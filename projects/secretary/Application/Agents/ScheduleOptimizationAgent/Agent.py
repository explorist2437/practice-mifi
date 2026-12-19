from __future__ import annotations

import json
from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, Field

from Application.Agents.common.runtime import AgentRuntimeError, create_agent_llm, run_tool_once
from Application.Agents.ScheduleOptimizationAgent.prompts import SYSTEM_PROMPT
from Application.Database import database


class RebalanceScheduleArgs(BaseModel):
    model_config = ConfigDict(extra="forbid")

    max_events_per_day: int = Field(default=1, ge=1, le=7)
    strategy: Literal["balanced", "fewest_moves"] = "balanced"


class ScheduleOptimizationAgent:
    """Отдельный LLM-агент для безопасного перераспределения существующих событий."""

    def __init__(self, *, enable_llm: bool = True) -> None:
        self.enable_llm = enable_llm
        self._llm = None

    def _get_llm(self):
        if self._llm is None:
            self._llm = create_agent_llm("schedule_optimizer")
        return self._llm

    @staticmethod
    def _snapshot(schedule_id: int) -> dict[str, Any]:
        schedule = database.get_schedule(schedule_id)
        events = [
            {
                "id": item.get("id"),
                "title": item.get("title"),
                "description": item.get("description"),
                "day_index": item.get("day_index"),
                "start_time_in_minutes": item.get("start_time_in_minutes"),
                "end_time_in_minutes": item.get("end_time_in_minutes"),
                "color": item.get("color"),
            }
            for item in schedule.get("events", [])
            if item.get("type", "event") == "event"
        ]
        return {"schedule_id": schedule_id, "period": schedule.get("period", "Week"), "events": events}

    def run(self, data: dict[str, Any]) -> dict[str, Any]:
        schedule_id = data.get("schedule_id")
        if isinstance(schedule_id, bool):
            return self._error("Не выбран корректный ID расписания.")
        try:
            schedule_id = int(schedule_id)
        except (TypeError, ValueError, OverflowError):
            return self._error("Для перераспределения сначала выберите расписание.")
        if schedule_id <= 0:
            return self._error("Для перераспределения сначала выберите расписание.")

        try:
            result = database.rebalance_events(
                schedule_id,
                max_events_per_day=int(data.get("max_events_per_day", 1)),
                strategy=str(data.get("strategy", "balanced")),
            )
        except (ValueError, RuntimeError, OSError) as exc:
            return self._error(str(exc))

        result["agent"] = "ScheduleOptimizationAgent"
        result["llm_used"] = False
        result["fallback"] = "deterministic" if self.enable_llm else None
        result["message"] = self._format_message(result)
        return result

    def run_with_llm(self, data: dict[str, Any], command: str = "", version_context: dict[str, Any] | None = None) -> dict[str, Any]:
        if not self.enable_llm:
            return self.run(data)

        trusted_limit = int(data.get("max_events_per_day", 1))
        trusted_strategy = str(data.get("strategy", "balanced"))
        try:
            schedule_id = int(data.get("schedule_id"))
        except (TypeError, ValueError, OverflowError):
            return self._error("Для перераспределения сначала выберите расписание.")
        snapshot = self._snapshot(schedule_id)

        try:
            from langchain_core.tools import StructuredTool

            def rebalance_schedule(
                max_events_per_day: int = 1,
                strategy: str = "balanced",
            ) -> dict[str, Any]:
                if max_events_per_day != trusted_limit or strategy != trusted_strategy:
                    raise ValueError("Модель изменила ограничения, заданные оркестратором.")
                result = self.run({
                    "schedule_id": schedule_id,
                    "max_events_per_day": trusted_limit,
                    "strategy": trusted_strategy,
                })
                if not result.get("success"):
                    raise ValueError(result.get("message", "Перераспределение не выполнено."))
                return result

            tool = StructuredTool.from_function(
                func=rebalance_schedule,
                name="rebalance_schedule",
                description=(
                    "Перераспределить только существующие события по дням. "
                    "Не создаёт и не удаляет записи; дедлайны не изменяет."
                ),
                args_schema=RebalanceScheduleArgs,
            )
            context = {
                "user_command": command,
                "schedule_snapshot": snapshot,
                "version_context": version_context or {},
                "approved_constraints": {
                    "max_events_per_day": trusted_limit,
                    "strategy": trusted_strategy,
                    "preserve_ids_titles_colors_and_time_of_day": True,
                    "events_only": True,
                },
            }
            result = run_tool_once(
                llm=self._get_llm(),
                tool=tool,
                system_prompt=SYSTEM_PROMPT,
                user_content=json.dumps(context, ensure_ascii=False),
                args_schema=RebalanceScheduleArgs,
            )
            if not isinstance(result, dict) or not result.get("success"):
                raise AgentRuntimeError("Инструмент оптимизации вернул некорректный результат.")
            result["agent"] = "ScheduleOptimizationAgent"
            result["llm_used"] = True
            result["fallback"] = None
            result["message"] = self._format_message(result)
            return result
        except Exception as exc:
            # Для строго ограниченной операции можно безопасно выполнить тот же алгоритм Python.
            print(f"[ScheduleOptimizationAgent] LLM fallback: {type(exc).__name__}: {exc}")
            fallback = self.run({
                "schedule_id": schedule_id,
                "max_events_per_day": trusted_limit,
                "strategy": trusted_strategy,
            })
            fallback["llm_used"] = False
            fallback["fallback"] = "deterministic_after_llm_error"
            fallback["agent_error"] = type(exc).__name__
            return fallback

    @staticmethod
    def _format_message(result: dict[str, Any]) -> str:
        if not result.get("success"):
            return str(result.get("message", "Не удалось перераспределить расписание."))
        if not result.get("changed"):
            return str(result.get("message", "Расписание уже соответствует ограничению."))

        day_names = ("понедельник", "вторник", "среда", "четверг", "пятница", "суббота", "воскресенье")
        lines = []
        for move in result.get("moves", []):
            old_day = int(move.get("from_day", 0))
            new_day = int(move.get("to_day", 0))
            start = move.get("start_time_in_minutes")
            end = move.get("end_time_in_minutes")
            interval = ""
            if start is not None and end is not None:
                start_local = int(start) % 1440
                end_local = int(end) % 1440
                end_label = "24:00" if end_local == 0 and int(end) > int(start) else f"{end_local // 60:02d}:{end_local % 60:02d}"
                interval = f" ({start_local // 60:02d}:{start_local % 60:02d}–{end_label})"
            title = str(move.get("title", "Без названия"))
            lines.append(f"«{title}»: {day_names[old_day % 7]} → {day_names[new_day % 7]}{interval}")

        return (
            f"Перераспределил {len(lines)} {('событие' if len(lines) == 1 else 'события' if 2 <= len(lines) <= 4 else 'событий')}. "
            "Существующие записи сохранены; дедлайны не менялись.\n" + "\n".join(lines)
        )

    @staticmethod
    def _error(message: str) -> dict[str, Any]:
        return {
            "success": False,
            "changed": False,
            "moved_count": 0,
            "message": message,
            "agent": "ScheduleOptimizationAgent",
            "llm_used": False,
        }
