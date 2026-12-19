from __future__ import annotations

import json
import re
from difflib import SequenceMatcher
from typing import Any

from pydantic import BaseModel, ConfigDict, Field

from Application.Agents.common.runtime import AgentRuntimeError, create_agent_llm, run_tool_once
from Application.Agents.ExplanationAgent.prompts import SYSTEM_PROMPT


class ExplanationArgs(BaseModel):
    model_config = ConfigDict(extra="forbid")

    message: str = Field(min_length=10, max_length=1500)


class ExplanationAgent:
    """Формирует пользователю объяснение результатов планирования и проверок."""

    WEEKDAYS = ("понедельник", "вторник", "среда", "четверг", "пятница", "суббота", "воскресенье")

    def __init__(self, theme_id_file: str | None = None, *, enable_llm: bool = True) -> None:
        self.theme_id_file = theme_id_file
        self.enable_llm = enable_llm
        self._llm = None

    def run_with_llm(self, data: dict[str, Any], command: str = "") -> dict[str, Any]:
        result = self.run(data)
        if not self.enable_llm:
            return result

        try:
            from langchain_core.tools import StructuredTool

            def deliver_explanation(message: str) -> dict[str, str]:
                clean = message.strip()
                if not clean:
                    raise ValueError("ExplanationAgent не сформировал ответ.")
                return {"message": clean}

            tool = StructuredTool.from_function(
                func=deliver_explanation,
                name="deliver_explanation",
                description="Передать пользователю краткое объяснение результата планирования или проверки.",
                args_schema=ExplanationArgs,
            )
            context = {
                "user_command": command[:500],
                "canonical_result": {
                    "status": result.get("status"),
                    "message": result.get("message"),
                },
                "instruction": "Сохрани все факты из canonical_result. Можно только слегка улучшить формулировку.",
            }
            delivered = run_tool_once(
                llm=self._get_llm(),
                tool=tool,
                system_prompt=SYSTEM_PROMPT,
                user_content=json.dumps(context, ensure_ascii=False),
                args_schema=ExplanationArgs,
            )
            if not isinstance(delivered, dict) or not delivered.get("message"):
                raise AgentRuntimeError("ExplanationAgent вернул пустое объяснение.")
            candidate = str(delivered["message"]).strip()
            if not self._is_sane_rewrite(candidate, str(result.get("message", ""))):
                return {**result, "llm_used": True, "fallback": "deterministic", "llm_output_rejected": True}
            return {**result, "message": candidate, "llm_used": True}
        except Exception as exc:
            print(f"[{self.__class__.__name__}] LLM fallback: {type(exc).__name__}: {exc}")
            return {**result, "llm_used": False, "fallback": "deterministic", "agent_error": type(exc).__name__}

    @staticmethod
    def _is_sane_rewrite(candidate: str, canonical: str) -> bool:
        candidate = re.sub(r"\s+", " ", candidate).strip()
        canonical = re.sub(r"\s+", " ", canonical).strip()
        if not candidate or len(candidate) > 420 or len(candidate) > max(180, len(canonical) * 1.65):
            return False
        if not re.search(r"[А-Яа-яЁё]", candidate):
            return False
        lowered = candidate.casefold()
        unwanted = (
            "как ии", "как языковая модель", "я являюсь", "я искусственный интеллект",
            "с удовольствием помогу", "надеюсь, это поможет", "вот что я сделал",
            "для вашего удобства", "http://", "https://", "```",
        )
        if any(token in lowered for token in unwanted):
            return False
        if candidate.count("\n") > 1 or candidate.count("!") > 1:
            return False
        if len(re.findall(r"[.!?](?:\s|$)", candidate)) > 3:
            return False

        number_pattern = r"\d+(?::\d+|[-./]\d+)*"
        canonical_numbers = set(re.findall(number_pattern, canonical))
        candidate_numbers = set(re.findall(number_pattern, candidate))
        if candidate_numbers != canonical_numbers:
            return False

        weekdays = ("понедельник", "вторник", "среда", "четверг", "пятница", "суббота", "воскресенье")
        canonical_weekdays = {weekday for weekday in weekdays if weekday in canonical.casefold()}
        candidate_weekdays = {weekday for weekday in weekdays if weekday in lowered}
        if candidate_weekdays != canonical_weekdays:
            return False

        quoted_titles = re.findall(r"[«\"]([^»\"]+)[»\"]", canonical)
        for title in quoted_titles:
            title_tokens = [token.casefold() for token in re.findall(r"[а-яёa-z0-9]+", title)]
            significant_stems = [token[:max(3, len(token) - 2)] for token in title_tokens if len(token) >= 4]
            if significant_stems and not any(stem in lowered for stem in significant_stems):
                return False

        similarity = SequenceMatcher(None, canonical.casefold(), candidate.casefold()).ratio()
        return similarity >= 0.38

    def _get_llm(self):
        if self._llm is None:
            self._llm = create_agent_llm("explanation")
        return self._llm

    def run(self, data: dict[str, Any]) -> dict[str, Any]:
        if not isinstance(data, dict):
            return {"agent": "ExplanationAgent", "status": "error", "message": "Нет данных для объяснения результата."}

        intent = data.get("intent", "plan_day")
        planner = data.get("planner_result") or {}
        conflict = data.get("conflict_result") or {}

        if not conflict.get("is_valid", True):
            issues = conflict.get("conflicts", [])
            details = []
            for issue in issues[:3] if isinstance(issues, list) else []:
                if not isinstance(issue, dict):
                    continue
                title = str(issue.get("title") or "Запись")
                other = str(issue.get("conflicts_with") or "")
                reason = str(issue.get("reason") or "конфликт интервалов")
                details.append(f"«{title}»" + (f" пересекается с «{other}»" if other else "") + f": {reason}")
            suffix = " " + " ".join(details) if details else ""
            return {
                "agent": "ExplanationAgent",
                "status": "conflict",
                "message": f"Не применил план: обнаружено конфликтов — {len(issues) if isinstance(issues, list) else 0}. Исправьте ограничения и повторите запрос." + suffix,
            }

        if intent == "check_load":
            rows = planner.get("load", [])
            if not rows:
                message = "Пока нет событий с временными интервалами, поэтому загрузку оценить нечего."
            else:
                busiest = max(rows, key=lambda row: row.get("load_percent", 0))
                message = (
                    f"Проверил расписание. Самый загруженный день — {self._day_label(busiest.get('day_index'), data.get('schedule', {}))}: "
                    f"занято {busiest['busy_minutes'] // 60} ч {busiest['busy_minutes'] % 60:02d} мин "
                    f"({busiest['load_percent']}% рабочего окна)."
                )
                if busiest.get("load_percent", 0) >= 85:
                    message += " Это плотный день — лучше оставить резерв."
            return {"agent": "ExplanationAgent", "status": "ok", "message": message}

        if intent == "plan_events":
            creations = planner.get("event_creations", [])
            requested = planner.get("requested_count", len(creations))
            unscheduled = planner.get("unscheduled_events", [])
            title = str((creations[0].get("title") if creations else data.get("event_request", {}).get("title")) or "события")
            duration = planner.get("duration_minutes")
            if creations:
                message = f"Подготовил {len(creations)} из {requested} событий «{title}»."
                preview = creations[:7]
                places = [
                    f"{self._day_label(item.get('day_index'), data.get('schedule', {}))} "
                    f"{self._time(item.get('start_time_in_minutes'))}–{self._time(item.get('end_time_in_minutes'))}"
                    for item in preview
                ]
                message += " " + "; ".join(places) + "."
                if duration:
                    message += f" Длительность каждого — {duration // 60} ч {duration % 60:02d} мин."
            else:
                message = planner.get("message", "Не удалось подобрать интервалы для новых событий.")
            if unscheduled:
                message += f" Не удалось разместить: {len(unscheduled)}."
                for item in unscheduled[:3]:
                    message += f" {self._day_label(item.get('day_index'), data.get('schedule', {}))}: {item.get('reason', 'нет свободного окна')}"
            return {"agent": "ExplanationAgent", "status": "ok" if creations else "needs_input", "message": message}

        assignments = planner.get("assignments", [])
        needs_duration = planner.get("needs_duration", [])
        overdue = planner.get("overdue", [])
        unscheduled = planner.get("unscheduled", [])
        invalid_tasks = planner.get("invalid_tasks", [])
        invalid_events = planner.get("invalid_events", [])
        already = planner.get("already_scheduled", [])

        if not assignments and not (needs_duration or overdue or unscheduled or invalid_tasks or invalid_events or already):
            message = "В расписании нет дедлайнов, которым нужно назначить время."
        elif not assignments and already and not (needs_duration or overdue or unscheduled or invalid_tasks or invalid_events):
            message = "Подходящие дедлайны уже имеют назначенное время — расписание оставил без изменений."
        elif assignments:
            count = len(assignments)
            message = f"Подготовил план: размещено {count} {self._plural_ru(count, ('дедлайн', 'дедлайна', 'дедлайнов'))}."
            blocks = [
                f"«{item['title']}» — {self._day_label(item.get('day_index'), data.get('schedule', {}))}, "
                f"{self._time(item['start_time_in_minutes'])}–{self._time(item['end_time_in_minutes'])}"
                for item in assignments[:5]
            ]
            message += " " + ", ".join(blocks) + "."
            if len(assignments) > len(blocks):
                message += f" Ещё {len(assignments) - len(blocks)} — в остальных днях."
        else:
            message = "Пока не удалось безопасно разместить новые дедлайны."

        if needs_duration:
            message += f" У {len(needs_duration)} дедлайнов не указана длительность — добавьте её, чтобы их можно было разместить."
        if overdue:
            message += f" {len(overdue)} дедлайнов уже просрочено."
        if unscheduled:
            message += f" Для {len(unscheduled)} дедлайнов не нашлось свободного окна до срока."
        if invalid_tasks:
            message += f" У {len(invalid_tasks)} дедлайнов некорректные данные или неполный интервал — исправьте их перед планированием."
        if invalid_events:
            message += f" У {len(invalid_events)} событий некорректные или неполные интервалы — проверьте их перед планированием."
        if already and assignments:
            message += f" Ещё {len(already)} уже имеют назначенное время и оставлены без изменений."
        return {"agent": "ExplanationAgent", "status": "ok", "message": message}

    @classmethod
    def _day_label(cls, day_index: Any, schedule: Any) -> str:
        try:
            index = int(day_index)
        except (TypeError, ValueError):
            return "день не указан"
        period = schedule.get("period", "Week") if isinstance(schedule, dict) else "Week"
        if period == "Day":
            return "сегодня"
        if period == "Week" and 0 <= index < len(cls.WEEKDAYS):
            return cls.WEEKDAYS[index]
        return f"день {index + 1}"

    @staticmethod
    def _time(minutes: int) -> str:
        local = int(minutes) % 1440
        return f"{local // 60:02d}:{local % 60:02d}"

    @staticmethod
    def _plural_ru(number: int, forms: tuple[str, str, str]) -> str:
        value = abs(int(number))
        last_two = value % 100
        last = value % 10
        if 11 <= last_two <= 14:
            return forms[2]
        if last == 1:
            return forms[0]
        if 2 <= last <= 4:
            return forms[1]
        return forms[2]
