from __future__ import annotations

import operator
import os
import re
from datetime import datetime
from typing import Annotated, Any, Literal, TypedDict
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

from pydantic import BaseModel, ConfigDict, Field

from Application.Agents.ConflictAgent.Agent import ConflictAgent
from Application.Agents.ExplanationAgent.Agent import ExplanationAgent
from Application.Agents.PlannerAgent.Agent import PlannerAgent
from Application.Agents.TaskAgent.Agent import TaskAgent
from Application.Agents.ScheduleOptimizationAgent.Agent import ScheduleOptimizationAgent
from Application.Agents.OrchestratorAgent.prompts import SYSTEM_PROMPT
from Application.Agents.OrchestratorAgent.normalization import (
    extract_color,
    extract_deadline_date,
    extract_event_title,
    extract_named_weekdays,
    extract_task_title,
    extract_weekday_indices,
    normalise_text,
    parse_duration_minutes,
    parse_single_time,
    parse_time_range,
)


class CommandIntent(BaseModel):
    """Структурированное намерение, которое LLM извлекает из текста."""

    model_config = ConfigDict(extra="forbid")

    intent: Literal[
        "create_task",
        "create_event",
        "list_tasks",
        "list_schedule",
        "get_task",
        "update_task",
        "delete_task",
        "plan_day",
        "check_load",
        "rebalance_schedule",
        "clarify",
        "unknown",
    ] = Field(description="Главное намерение пользователя.")
    title: str | None = Field(default=None, description="Название задачи.")
    description: str | None = Field(default=None, description="Описание задачи.")
    deadline: str | None = Field(
        default=None,
        description="Дедлайн в формате YYYY-MM-DD. Относительные даты вычисляй от текущей даты из контекста.",
    )
    priority: Literal["low", "medium", "high"] | None = Field(
        default=None, description="Приоритет задачи: low, medium или high."
    )
    status: Literal["pending", "in_progress", "completed"] | None = Field(
        default=None, description="Статус задачи."
    )
    task_id: int | None = Field(
        default=None, ge=1,
        description="ID существующей задачи. Заполняй только если пользователь явно назвал ID.",
    )
    item_type: Literal["task", "event", "all"] | None = Field(
        default=None, description="Какие элементы показать при чтении расписания."
    )
    day_index: int | None = Field(
        default=None, ge=0, le=27,
        description="Индекс дня в периоде расписания, если пользователь явно указал день.",
    )
    start_time_in_minutes: int | None = Field(
        default=None, ge=0,
        description="Начало элемента в минутах от начала периода расписания.",
    )
    end_time_in_minutes: int | None = Field(
        default=None, ge=0,
        description="Конец элемента в минутах от начала периода расписания.",
    )
    estimated_duration_minutes: int | None = Field(
        default=None, ge=1, le=1440,
        description="Оценочная длительность задачи в минутах.",
    )
    sessions_per_week: int | None = Field(
        default=None, ge=1, le=7,
        description="Сколько раз в неделю повторять событие.",
    )
    days_of_week: list[int] | None = Field(
        default=None, description="Дни недели: 0 — понедельник, 6 — воскресенье.",
    )
    event_start_time: str | None = Field(
        default=None, description="Время начала события HH:MM.",
    )
    event_end_time: str | None = Field(
        default=None, description="Время окончания события HH:MM.",
    )
    color: str | None = Field(default=None, description="Цвет из палитры, только если пользователь явно назвал цвет.")
    clarification_question: str | None = Field(
        default=None,
        description="Один короткий вопрос, если без уточнения нельзя безопасно выполнить запрос.",
    )


class OrchestratorState(TypedDict, total=False):
    command: str
    schedule_id: int | None
    schedule_meta: dict[str, Any]
    schedule_version_context: dict[str, Any]
    chat_history: list[dict[str, Any]]
    confirmed: bool
    intent: CommandIntent
    task_result: dict[str, Any]
    planner_result: dict[str, Any]
    conflict_result: dict[str, Any]
    explanation_result: dict[str, Any]
    agent_results: Annotated[list[dict[str, Any]], operator.add]
    status: str
    message: str
    event_context: str


class OrchestratorAgent:
    """Распознаёт намерение и управляет последовательностью специализированных агентов.

    Структурированные запросы с `action` по-прежнему напрямую передаются TaskAgent.
    Для свободного текста используется LangGraph + Cloud.ru Foundation Models.
    """

    TASK_INTENTS = {"create_task", "create_event", "list_tasks", "list_schedule", "get_task", "update_task", "delete_task"}
    PLANNING_INTENTS = {"plan_day", "check_load"}
    SCHEDULE_OPTIMIZATION_INTENTS = {"rebalance_schedule"}
    WEEKDAYS = ("понедельник", "вторник", "среда", "четверг", "пятница", "суббота", "воскресенье")

    def __init__(
        self,
        theme_id_file: str | None = None,
        *,
        enable_agent_llms: bool = True,
    ) -> None:
        self.theme_id_file = theme_id_file
        self.enable_agent_llms = enable_agent_llms
        self.conflict_agent = ConflictAgent(theme_id_file=theme_id_file, enable_llm=enable_agent_llms)
        self.explanation_agent = ExplanationAgent(theme_id_file=theme_id_file, enable_llm=enable_agent_llms)
        self.planner_agent = PlannerAgent(theme_id_file=theme_id_file, enable_llm=enable_agent_llms)
        self.task_agent = TaskAgent(theme_id_file=theme_id_file, enable_llm=enable_agent_llms)
        self.schedule_optimizer = ScheduleOptimizationAgent(enable_llm=enable_agent_llms)
        self._intent_parser = None
        self._graph = None

    def refresh_model(self) -> None:
        self._intent_parser = None
        self._graph = None
        for agent in (
            self.conflict_agent, self.explanation_agent, self.planner_agent,
            self.task_agent, self.schedule_optimizer,
        ):
            agent._llm = None

    def run(self, data: dict[str, Any]) -> dict[str, Any]:
        """Обрабатывает структурированную команду или естественный язык."""
        if not isinstance(data, dict):
            return self._result("error", "Запрос должен быть JSON-объектом.")

        if data.get("action") is not None:
            result = self.task_agent.run_with_llm(data, command="")
            return {
                **result,
                "status": "ok" if result.get("success") else "error",
                "agents_called": ["TaskAgent"],
            }

        command = data.get("command")
        if not isinstance(command, str) or not command.strip():
            return self._result(
                "error",
                "Введите команду или передайте структурированное действие в поле action.",
            )
        if len(command) > 2000:
            return self._result("error", "Команда слишком длинная: максимум 2000 символов.")

        schedule_id = self._parse_schedule_id(data.get("schedule_id"))
        if data.get("schedule_id") is not None and schedule_id is None:
            return self._result("error", "schedule_id должен быть положительным целым числом.")

        history = self._normalise_chat_history(data.get("chat_history"))
        version_context = data.get("schedule_version_context")

        if self._is_delete_all_events_command(command):
            delete_result = self.task_agent.run({
                "action": "delete_all_events",
                "schedule_id": schedule_id,
            })
            if not delete_result.get("success"):
                return self._result("error", delete_result.get("message", "Не удалось удалить события."))
            deleted_count = int(delete_result.get("deleted_count", 0))
            message = (
                f"Удалил {deleted_count} {self._plural_ru(deleted_count, ('событие', 'события', 'событий'))}. "
                "Дедлайны оставил без изменений."
            )
            return {
                "status": "ok",
                "success": True,
                "message": message,
                "intent": {"intent": "delete_all_events"},
                "agents_called": ["TaskAgent"],
                "task_result": delete_result,
            }

        if self._is_rebalance_schedule_command(command):
            return self._execute_schedule_rebalance(
                schedule_id=schedule_id,
                command=command.strip(),
                version_context=version_context if isinstance(version_context, dict) else {},
            )

        recurring_intent, event_context = self._prepare_recurring_intent(command.strip(), history)
        if recurring_intent.intent == "create_event":
            return self._execute_preparsed_intent(
                recurring_intent, command.strip(), schedule_id,
                self._schedule_meta(data.get("schedule")), version_context,
                event_context=event_context,
            )

        explicit_event = self._preparse_explicit_event_intent(command.strip())
        if explicit_event is not None:
            return self._execute_preparsed_intent(
                explicit_event, command.strip(), schedule_id,
                self._schedule_meta(data.get("schedule")), version_context,
            )

        explicit_task = self._preparse_explicit_deadline_intent(command.strip(), self._schedule_meta(data.get("schedule")))
        if explicit_task is not None:
            return self._execute_preparsed_intent(
                explicit_task, command.strip(), schedule_id,
                self._schedule_meta(data.get("schedule")), version_context,
            )

        try:
            graph = self._get_graph()
            output = graph.invoke({
                "command": command.strip(),
                "schedule_id": schedule_id,
                "schedule_meta": self._schedule_meta(data.get("schedule")),
                "schedule_version_context": version_context,
                "chat_history": self._normalise_chat_history(data.get("chat_history")),
                "confirmed": data.get("confirmed") is True,
                "agent_results": [],
            })
        except RuntimeError as exc:
            return self._result("configuration_error", str(exc))
        except Exception as exc:
            print(f"[OrchestratorAgent] {type(exc).__name__}: {exc}")
            return self._result(
                "error",
                "Не удалось обработать команду через LLM. Проверьте API-ключ, модель и подключение; подробности есть в консоли.",
            )

        parsed = output.get("intent")
        return {
            "status": output.get("status", "error"),
            "success": output.get("status") == "ok",
            "message": output.get("message", "Команда обработана."),
            "intent": parsed.model_dump(exclude_none=True) if parsed else None,
            "agent_results": output.get("agent_results", []),
            "agents_called": [
                item["agent"] for item in output.get("agent_results", [])
                if item.get("agent")
            ],
            "task_result": output.get("task_result"),
            "planner_result": output.get("planner_result"),
            "conflict_result": output.get("conflict_result"),
            "explanation_result": output.get("explanation_result"),
        }

    def _execute_preparsed_intent(
        self,
        intent: CommandIntent,
        command: str,
        schedule_id: int | None,
        schedule_meta: dict[str, Any],
        version_context: dict[str, Any] | None,
        *,
        event_context: str | None = None,
    ) -> dict[str, Any]:
        state: OrchestratorState = {
            "command": command,
            "event_context": event_context or command,
            "schedule_id": schedule_id,
            "schedule_meta": schedule_meta,
            "schedule_version_context": version_context,
            "intent": intent,
            "agent_results": [],
        }
        operation = self._run_task_operation(state)
        traces = [
            {"step": "intent_recognition", "intent": intent.intent, "source": "deterministic_normalizer"},
            *operation.get("agent_results", []),
        ]
        return {
            "status": operation.get("status", "error"),
            "success": operation.get("status") == "ok",
            "message": operation.get("message", "Не удалось выполнить команду."),
            "intent": intent.model_dump(exclude_none=True),
            "agent_results": traces,
            "agents_called": [item["agent"] for item in traces if item.get("agent")],
            "task_result": operation.get("task_result"),
            "planner_result": None,
            "conflict_result": None,
            "explanation_result": None,
        }

    @classmethod
    def _preparse_explicit_event_intent(cls, command: str) -> CommandIntent | None:
        text = normalise_text(command)
        if not re.search(r"\b(?:создай|создать|добавь|добавить|запланируй|запланировать)\b", text):
            return None
        if not re.search(r"\b(?:событие|мероприятие)\b", text):
            return None
        days = extract_weekday_indices(text)
        has_time = parse_time_range(text) is not None or parse_single_time(text) is not None
        if not days or not has_time:
            return None
        title = extract_event_title(command)
        if not title:
            return None
        color = extract_color(text)
        return CommandIntent(
            intent="create_event",
            title=title,
            sessions_per_week=len(days),
            days_of_week=days,
            event_start_time=None,
            estimated_duration_minutes=parse_duration_minutes(text) if parse_time_range(text) is None else None,
            color=color,
        )

    def _preparse_explicit_deadline_intent(
        self, command: str, schedule_meta: dict[str, Any]
    ) -> CommandIntent | None:
        text = normalise_text(command)
        is_deadline_command = bool(re.search(
            r"\b(?:дедлайн|задач[ауи]?|срок|сдать|сдача)\b", text
        ))
        has_create_verb = bool(re.search(
            r"\b(?:создай|создать|добавь|добавить|поставь|поставить|запиши|записать)\b", text
        ))
        if not is_deadline_command or not has_create_verb:
            return None
        now = self._local_now()
        due_date = extract_deadline_date(text, now)
        title = extract_task_title(command)
        if due_date is None or not title:
            return None
        time_minute = parse_single_time(text)
        period = schedule_meta.get("period", "Week") if isinstance(schedule_meta, dict) else "Week"
        if period == "Day":
            day_index = 0
        elif period == "Month":
            day_index = min(due_date.day - 1, 27)
        else:
            day_index = due_date.weekday()
        return CommandIntent(
            intent="create_task",
            title=title,
            description="Красный оттенок — визуальный приоритет." if extract_color(text) == "#FB7185" else None,
            deadline=due_date.isoformat(),
            priority="high" if extract_color(text) == "#FB7185" else "medium",
            day_index=day_index,
            start_time_in_minutes=(day_index * 1440 + time_minute) if time_minute is not None else None,
            color=extract_color(text),
        )

    def _apply_explicit_user_constraints(
        self, intent: CommandIntent, command: str, schedule_period: str = "Week"
    ) -> CommandIntent:
        """Explicit date/time/day/title data from the user outranks any model guess."""
        updates: dict[str, Any] = {}
        text = normalise_text(command)

        explicit_color = extract_color(text)
        updates["color"] = explicit_color

        if intent.intent == "create_event":
            explicit_days = extract_weekday_indices(text)
            if explicit_days:
                updates["days_of_week"] = explicit_days
                grouped = bool(re.search(
                    r"\b(?:каждый день|ежедневно|во все дни|все дни недели|без выходных|во все будние дни|все будние дни|по будням|в будни|каждый будний день|каждые будни|в будние дни|в рабочие дни|по рабочим дням|по выходным|каждые выходные|в выходные дни|на выходных|в выходные)\b",
                    text,
                ))
                has_explicit_frequency = bool(re.search(
                    r"\b(?:\d+|один|одна|одно|два|две|пару|три|четыре|пять|шесть|семь)\s*(?:раз(?:а|ов)?\s*)?(?:в|за)\s+недел",
                    text,
                ))
                if grouped or not has_explicit_frequency:
                    updates["sessions_per_week"] = len(explicit_days)
            time_range = parse_time_range(command)
            if time_range:
                start, end = time_range
                updates["event_start_time"] = f"{start // 60:02d}:{start % 60:02d}"
                updates["event_end_time"] = f"{end // 60:02d}:{end % 60:02d}"
                updates["estimated_duration_minutes"] = end - start
            else:
                single_time = parse_single_time(command)
                if single_time is not None:
                    updates["event_start_time"] = f"{single_time // 60:02d}:{single_time % 60:02d}"
                if self._has_explicit_duration(command):
                    updates["estimated_duration_minutes"] = parse_duration_minutes(command)
            explicit_title = extract_event_title(command)
            if explicit_title:
                updates["title"] = explicit_title
            elif any(token in text for token in ("трениров", "спорт", "йог", "учеб", "работ", "пробеж")):
                updates["title"] = self._event_title_from_command(command)

        elif intent.intent == "create_task":
            explicit_date = extract_deadline_date(command, self._local_now())
            if explicit_date is not None:
                updates["deadline"] = explicit_date.isoformat()
                if schedule_period == "Day":
                    updates["day_index"] = 0
                elif schedule_period == "Month":
                    updates["day_index"] = min(explicit_date.day - 1, 27)
                else:
                    updates["day_index"] = explicit_date.weekday()
            explicit_title = extract_task_title(command)
            if explicit_title:
                updates["title"] = explicit_title
            time_minute = parse_single_time(command)
            if time_minute is not None and updates.get("day_index", intent.day_index) is not None:
                day_index = updates.get("day_index", intent.day_index)
                updates["start_time_in_minutes"] = int(day_index) * 1440 + time_minute

        return intent.model_copy(update=updates)

    def _get_intent_parser(self):
        if self._intent_parser is None:
            try:
                from .llm_config import create_chat_model
            except ImportError as exc:
                raise RuntimeError(
                    "Не установлены зависимости LLM. Выполните: python -m pip install -r requirements.txt"
                ) from exc

            llm = create_chat_model("orchestrator")
            self._intent_parser = llm.with_structured_output(
                CommandIntent,
                method="function_calling",
            )
        return self._intent_parser

    def _get_graph(self):
        if self._graph is not None:
            return self._graph

        try:
            from langchain_core.messages import HumanMessage, SystemMessage
            from langgraph.graph import END, START, StateGraph
        except ImportError as exc:
            raise RuntimeError(
                "Не установлены LangGraph/LangChain. Выполните: python -m pip install -r requirements.txt"
            ) from exc

        def recognize(state: OrchestratorState) -> dict[str, Any]:
            history = self._normalise_chat_history(state.get("chat_history"))
            recurring, event_context = self._prepare_recurring_intent(state["command"], history)
            if recurring.intent == "create_event":
                return {
                    "intent": recurring,
                    "event_context": event_context,
                    "agent_results": [{"step": "intent_recognition", "intent": recurring.intent}],
                }

            now = self._local_now()
            schedule_meta = state.get("schedule_meta", {})
            context = (
                f"Текущая дата и время: {now.isoformat()}\n"
                f"Часовой пояс: {now.tzinfo}\n"
                f"Выбранное расписание: {schedule_meta or 'не передано'}\n"
                f"ID выбранного расписания (может отсутствовать): {state.get('schedule_id')}\n"
                f"Контекст сохранённых версий расписания: {state.get('schedule_version_context') or 'возвратов к версиям не было'}\n"
                "Используй текущее состояние расписания. Если оно было восстановлено, не возвращай отменённые изменения."
            )
            history_text = "\n".join(
                f"{item.get('role', 'unknown')}: {item.get('content', '')}"
                for item in history[-8:]
            ) or "История диалога отсутствует."
            parser = self._get_intent_parser()
            parsed = parser.invoke([
                SystemMessage(content=SYSTEM_PROMPT),
                HumanMessage(content=(
                    f"Контекст:\n{context}\n\n"
                    f"Предыдущие сообщения (только контекст, не выполняй их повторно):\n"
                    f"{history_text}\n\n"
                    f"Новая команда пользователя:\n{state['command']}"
                )),
            ])
            if not isinstance(parsed, CommandIntent):
                parsed = CommandIntent.model_validate(parsed)
            parsed = self._normalise_recurring_event_intent(parsed, state["command"])
            schedule_period = schedule_meta.get("period", "Week") if isinstance(schedule_meta, dict) else "Week"
            parsed = self._apply_explicit_user_constraints(parsed, state["command"], schedule_period)
            parsed = parsed.model_copy(update={"color": extract_color(state["command"])})
            return {
                "intent": parsed,
                "agent_results": [{"step": "intent_recognition", "intent": parsed.intent}],
            }

        def route_after_recognition(state: OrchestratorState) -> str:
            intent = state["intent"].intent
            if intent in self.TASK_INTENTS:
                return "task_operation"
            if intent in self.PLANNING_INTENTS:
                return "get_schedule_items"
            if intent in self.SCHEDULE_OPTIMIZATION_INTENTS:
                return "schedule_optimizer"
            return "finish_without_agent"

        def route_after_get(state: OrchestratorState) -> str:
            result = state.get("task_result", {})
            return "planner" if result.get("success") else "finish_without_agent"

        builder = StateGraph(OrchestratorState)
        builder.add_node("recognize", recognize)
        builder.add_node("task_operation", self._run_task_operation)
        builder.add_node("schedule_optimizer", self._run_schedule_optimization)
        builder.add_node("get_schedule_items", self._get_schedule_items)
        builder.add_node("planner", self._run_planner)
        builder.add_node("conflict", self._run_conflict)
        builder.add_node("explanation", self._run_explanation)
        builder.add_node("finish_without_agent", self._finish_without_agent)
        builder.add_node("finish_planning", self._finish_planning)

        builder.add_edge(START, "recognize")
        builder.add_conditional_edges(
            "recognize",
            route_after_recognition,
            {
                "task_operation": "task_operation",
                "schedule_optimizer": "schedule_optimizer",
                "get_schedule_items": "get_schedule_items",
                "finish_without_agent": "finish_without_agent",
            },
        )
        builder.add_edge("task_operation", END)
        builder.add_edge("schedule_optimizer", END)
        builder.add_conditional_edges(
            "get_schedule_items",
            route_after_get,
            {"planner": "planner", "finish_without_agent": "finish_without_agent"},
        )
        builder.add_edge("planner", "conflict")
        builder.add_edge("conflict", "explanation")
        builder.add_edge("explanation", "finish_planning")
        builder.add_edge("finish_without_agent", END)
        builder.add_edge("finish_planning", END)

        self._graph = builder.compile()
        return self._graph

    def _run_schedule_optimization(self, state: OrchestratorState) -> dict[str, Any]:
        schedule_id = state.get("schedule_id")
        result = self.schedule_optimizer.run_with_llm(
            {"schedule_id": schedule_id, "max_events_per_day": 1, "strategy": "balanced"},
            command=state.get("command", ""),
            version_context=state.get("schedule_version_context") or {},
        )
        return {
            "task_result": result,
            "status": "ok" if result.get("success") else "error",
            "message": result.get("message", "Не удалось перераспределить расписание."),
            "agent_results": [{
                "agent": "ScheduleOptimizationAgent",
                "action": "rebalance",
                "status": "ok" if result.get("success") else "error",
                "llm_used": result.get("llm_used", False),
            }],
        }

    def _run_task_operation(self, state: OrchestratorState) -> dict[str, Any]:
        intent = state["intent"]
        schedule_id = state.get("schedule_id")

        action_by_intent = {
            "create_task": "create",
            "create_event": (
                "replace_recurring_events" if intent.sessions_per_week is not None else "create_events"
            ),
            "list_tasks": "get",
            "list_schedule": "get",
            "get_task": "get",
            "update_task": "update",
            "delete_task": "delete",
        }
        action = action_by_intent[intent.intent]
        payload: dict[str, Any] = {"action": action}
        if schedule_id is not None:
            payload["schedule_id"] = schedule_id

        if intent.intent == "create_task":
            if not intent.title or not intent.title.strip():
                return {
                    "status": "clarification_required",
                    "message": "Как назвать задачу?",
                }
            for field in (
                "title", "description", "deadline", "priority", "status",
                "day_index", "start_time_in_minutes", "end_time_in_minutes",
                "estimated_duration_minutes", "color",
            ):
                value = getattr(intent, field)
                if value is not None:
                    payload[field] = value

        elif intent.intent == "create_event":
            try:
                event_command = state.get("event_context") or state["command"]
                payload["events"] = self._build_event_records(
                    intent, event_command, state.get("schedule_meta", {})
                )
                if action == "replace_recurring_events":
                    payload["replace_title"] = intent.title or "Событие"
                    if payload["replace_title"].casefold() == "тренировка":
                        payload["replace_titles"] = ["Событие"]
            except ValueError as exc:
                return {"status": "clarification_required", "message": str(exc)}

        elif intent.intent in {"list_tasks", "list_schedule"}:
            payload["item_type"] = "task" if intent.intent == "list_tasks" else "all"
            if intent.intent == "list_tasks":
                for field in ("priority", "status"):
                    value = getattr(intent, field)
                    if value is not None:
                        payload[field] = value

        elif intent.intent in {"get_task", "update_task", "delete_task"}:
            if intent.task_id is None:
                return {
                    "status": "clarification_required",
                    "message": "Укажите ID задачи. Я не буду угадывать, какую именно задачу нужно изменить.",
                }
            payload["task_id"] = intent.task_id
            if intent.intent == "update_task":
                for field in (
                    "title", "description", "deadline", "priority", "status",
                    "day_index", "start_time_in_minutes", "end_time_in_minutes",
                    "estimated_duration_minutes", "color",
                ):
                    value = getattr(intent, field)
                    if value is not None:
                        payload[field] = value
            if intent.intent == "delete_task" and not state.get("confirmed", False):
                return {
                    "status": "confirmation_required",
                    "message": (
                        f"Подтвердите удаление задачи с ID {intent.task_id}. "
                        "До отдельного подтверждения задача не удалена."
                    ),
                }

        version_context = state.get("schedule_version_context") or {}
        agent_command = state["command"]
        if version_context.get("note"):
            agent_command += f"\nКонтекст версии расписания: {version_context['note']}"
        result = self.task_agent.run_with_llm(payload, command=agent_command)
        trace = {
            "agent": "TaskAgent",
            "action": action,
            "status": "ok" if result.get("success") else "error",
        }
        if not result.get("success"):
            return {
                "task_result": result,
                "agent_results": [trace],
                "status": "error",
                "message": result.get("message", "TaskAgent не смог выполнить запрос."),
            }

        if intent.intent == "create_event":
            created = result.get("events", [])
            message = self._format_created_events(created, state.get("schedule_meta", {}))
        elif intent.intent == "create_task":
            task = result.get("task", {})
            title = task.get("title") or intent.title or "Задачу"
            deadline = task.get("deadline")
            message = f"Добавил задачу «{title}»."
            if deadline:
                message += f" Срок — {deadline}."
            else:
                message += " Срок не указан, поэтому задача сохранена без даты."
        elif intent.intent == "list_tasks":
            tasks = result.get("tasks", [])
            count = len(tasks)
            message = f"В расписании {count} {self._plural_ru(count, ('дедлайн', 'дедлайна', 'дедлайнов'))}."
            if tasks:
                message += " " + "; ".join(
                    f"«{item.get('title', 'Без названия')}»" + (f" — до {item['deadline']}" if item.get("deadline") else " — без даты")
                    for item in tasks[:5]
                ) + "."
                if count > 5:
                    message += f" Ещё {count - 5}."
        elif intent.intent == "list_schedule":
            events = result.get("events", [])
            tasks = result.get("tasks", [])
            message = (
                f"В расписании {len(events)} {self._plural_ru(len(events), ('событие', 'события', 'событий'))} "
                f"и {len(tasks)} {self._plural_ru(len(tasks), ('дедлайн', 'дедлайна', 'дедлайнов'))}."
            )
            names = [item.get("title", "Без названия") for item in [*events[:3], *tasks[:2]]]
            if names:
                message += " Сейчас в нём: " + ", ".join(f"«{name}»" for name in names) + "."
        elif intent.intent == "delete_task":
            message = f"Удалил задачу с ID {intent.task_id}."
        elif intent.intent == "update_task":
            updated = result.get("task", {})
            message = f"Обновил задачу «{updated.get('title') or intent.title or intent.task_id}»."
        elif intent.intent == "get_task":
            item = result.get("item") or result.get("task") or {}
            message = f"Задача «{item.get('title', 'Без названия')}»."
            if item.get("deadline"):
                message += f" Срок — {item['deadline']}."
            else:
                message += " Дата не указана."
        else:
            message = result.get("message", "Готово.")

        return {
            "task_result": result,
            "agent_results": [trace],
            "status": "ok",
            "message": message,
        }

    @classmethod
    def _prepare_recurring_intent(
        cls,
        command: str,
        history: list[dict[str, str]],
    ) -> tuple[CommandIntent, str]:
        recurring = cls._preparse_explicit_recurring_activity(command)
        pending_request = None

        if recurring.intent != "create_event" and not cls._is_standalone_command(command):
            pending_request = cls._pending_recurring_request(history)
            if pending_request:
                recurring = cls._preparse_explicit_recurring_activity(
                    cls._compose_recurring_event_context(command, history, base_request=pending_request)
                )

        event_context = command
        if recurring.intent == "create_event":
            sessions = recurring.sessions_per_week or 1
            current_days = cls._extract_weekday_indices(command)
            ordinal_days = cls._ordinal_weekday_selection(command, sessions)
            can_reuse_history = pending_request is not None or ordinal_days is not None
            if can_reuse_history:
                event_context = cls._compose_recurring_event_context(
                    command, history, base_request=pending_request
                )
            historical_days = (
                cls._latest_weekday_selection(history, sessions)
                if can_reuse_history else None
            )
            selected_days = current_days or historical_days or ordinal_days
            if selected_days:
                recurring = recurring.model_copy(update={"days_of_week": selected_days})
        return recurring, event_context

    @staticmethod
    def _is_rebalance_schedule_command(command: str) -> bool:
        text = normalise_text(command)
        has_distribution_verb = bool(re.search(
            r"\b(?:разбей|распредели|перераспредели|разнеси|перемести|оптимизируй)\w*\b", text
        ))
        has_single_event_constraint = bool(re.search(
            r"(?:не\s+более|не\s+больше|максимум)\s+(?:одного|одна|1)\s+"
            r"(?:событи\w*|заняти\w*)\s+(?:в|на)\s+день|"
            r"в\s+каждый\s+(?:день|из\s+дней).{0,80}(?:одн\w*\s+событи\w*|не\s+более)",
            text,
        ))
        has_actionable_rebalance_phrase = bool(re.search(
            r"\bсделай\s+так\b", text
        ))
        mentions_schedule_days = bool(re.search(
            r"\b(?:событи\w*|заняти\w*|расписани\w*|по\s+недел\w*)\b", text
        ))
        return mentions_schedule_days and has_single_event_constraint and (
            has_distribution_verb or has_actionable_rebalance_phrase
        )

    def _execute_schedule_rebalance(
        self,
        *,
        schedule_id: int | None,
        command: str,
        version_context: dict[str, Any] | None,
    ) -> dict[str, Any]:
        if schedule_id is None:
            return {
                "status": "clarification_required",
                "success": False,
                "message": "Сначала выберите расписание, которое нужно перераспределить.",
                "intent": {"intent": "rebalance_schedule", "max_events_per_day": 1},
                "agents_called": [],
            }

        result = self.schedule_optimizer.run_with_llm(
            {"schedule_id": schedule_id, "max_events_per_day": 1, "strategy": "balanced"},
            command=command,
            version_context=version_context or {},
        )
        success = bool(result.get("success"))
        return {
            "status": "ok" if success else "error",
            "success": success,
            "message": result.get("message", "Не удалось перераспределить расписание."),
            "intent": {"intent": "rebalance_schedule", "max_events_per_day": 1},
            "agents_called": ["ScheduleOptimizationAgent"],
            "agent_results": [{
                "agent": "ScheduleOptimizationAgent",
                "action": "rebalance",
                "status": "ok" if success else "error",
                "llm_used": result.get("llm_used", False),
                "fallback": result.get("fallback"),
            }],
            "optimization_result": result,
        }

    @staticmethod
    def _is_delete_all_events_command(command: str) -> bool:
        text = str(command or "").casefold().replace("ё", "е")
        has_delete = re.search(r"\b(удали|удалить|очисти|очистить)\b", text)
        has_all = re.search(r"\b(все|всех)\b", text)
        has_events = re.search(r"\b(события|событий|мероприятия|ивенты)\b", text)
        return bool(has_delete and has_all and has_events)

    @staticmethod
    def _is_standalone_command(command: str) -> bool:
        text = str(command or "").strip().casefold().replace("ё", "е")
        return bool(re.match(
            r"^(?:слушай[,! ]*)?(?:удали|удалить|очисти|очистить|покажи|показать|проверь|проверить|создай|создать|добавь|добавить|перенеси|перенести|измени|изменить|обнови|обновить|запланируй|запланировать)\b",
            text,
        ))

    @classmethod
    def _preparse_explicit_recurring_activity(cls, command: str) -> CommandIntent:
        return cls._normalise_recurring_event_intent(
            CommandIntent(intent="unknown"), command
        )

    @classmethod
    def _normalise_recurring_event_intent(cls, intent: CommandIntent, command: str) -> CommandIntent:
        text = command.casefold().replace("ё", "е")
        number_words = {
            "один": 1, "одна": 1, "одно": 1, "раз": 1,
            "два": 2, "две": 2, "пару": 2, "три": 3,
            "четыре": 4, "пять": 5, "шесть": 6, "семь": 7,
        }
        count_pattern = r"(?P<count>\d+|один|одна|одно|два|две|пару|три|четыре|пять|шесть|семь)"
        frequency = re.search(
            rf"\b{count_pattern}\s*(?:раз(?:а|ов)?\s*)?(?:в|за)\s+недел",
            text,
        )
        workout_count = re.search(rf"\b{count_pattern}\s+трениров\w*\s+(?:в|за)\s+недел", text)
        activity_count = re.search(rf"\b{count_pattern}\s+трениров\w*", text)
        thrice = re.search(r"\b(один|два|три)жды\s+в\s+недел", text)
        recurring_words = any(
            token in text
            for token in (
                "еженедельно", "каждую неделю", "каждой неделе", "каждую недел",
                "в начале недели", "в середине недели", "в конце недели",
                "по неделе", "разбросай по неделе", "распредели по неделе",
            )
        )
        activity_words = (
            "трениров", "спорт", "йог", "пробеж", "плаван", "заняти",
            "встреч", "урок", "практик", "репетитор", "футбол", "баскетбол",
            "учеб", "работ", "событи", "мероприяти",
        )
        is_activity = any(token in text for token in activity_words)
        explicit_days = cls._extract_weekday_indices(text)
        weekly_activity_count = activity_count and "недел" in text
        multiple_named_days = len(explicit_days) >= 2 and is_activity
        grouped_weekdays = bool(re.search(
            r"\b(?:каждый день|ежедневно|во все дни|все дни недели|во все будние дни|все будние дни|по будням|каждый будний день|каждые будни|в будние дни|по выходным|каждые выходные|в выходные дни|на выходных)\b",
            text,
        ))
        if not is_activity or not (
            frequency or workout_count or thrice or recurring_words
            or weekly_activity_count or multiple_named_days or grouped_weekdays
        ):
            return intent

        matched = frequency or workout_count or (
            activity_count if weekly_activity_count or multiple_named_days else None
        )
        if matched:
            raw_count = matched.group("count")
            sessions = int(raw_count) if raw_count.isdigit() else number_words[raw_count]
        elif thrice:
            sessions = {"один": 1, "два": 2, "три": 3}[thrice.group(1)]
        elif explicit_days:
            sessions = len(explicit_days)
        elif intent.sessions_per_week is not None:
            sessions = intent.sessions_per_week
        else:
            sessions = 1

        sessions = min(7, max(1, int(sessions)))
        title = cls._event_title_from_command(command)
        days = cls._extract_weekday_indices(text)
        return intent.model_copy(update={
            "intent": "create_event",
            "title": title,
            "sessions_per_week": sessions,
            "days_of_week": days or intent.days_of_week,
            "deadline": None,
            "priority": None,
            "status": None,
            "task_id": None,
        })

    @classmethod
    def _extract_weekday_indices(cls, text: str) -> list[int]:
        return extract_weekday_indices(text)

    @classmethod
    def _ordinal_weekday_selection(cls, text: str, sessions: int) -> list[int] | None:
        normalized = text.casefold().replace("ё", "е")
        has_beginning = "начале" in normalized or "начало недели" in normalized
        has_middle = "середине" in normalized or "середина недели" in normalized
        has_end = "конце" in normalized or "конец недели" in normalized
        if sessions == 3 and has_beginning and has_middle and has_end:
            return [0, 3, 6]
        if sessions == 2 and has_beginning and has_end:
            return [0, 6]
        if sessions == 1 and has_middle:
            return [3]
        return None

    @classmethod
    def _latest_weekday_selection(
        cls, history: list[dict[str, str]], sessions: int
    ) -> list[int] | None:
        for message in reversed(history):
            if message.get("role") != "user":
                continue
            days = cls._extract_weekday_indices(message.get("content", ""))
            if len(days) == sessions:
                return days
        return None

    @staticmethod
    def _has_explicit_event_time(text: str) -> bool:
        value = str(text or "").strip()
        return parse_time_range(value) is not None or parse_single_time(value) is not None

    @staticmethod
    def _has_explicit_duration(text: str) -> bool:
        normalized = text.casefold().replace("ё", "е")
        return bool(
            re.search(r"\b(?:на|по|длительностью|длительность)\s+\d{1,3}\s*(?:минут|мин)\b", normalized)
            or re.search(r"\b(?:на|по|длительностью|длительность)\s+\d+(?:[.,]\d+)?\s*(?:час|часа|часов|ч)\b", normalized)
            or re.search(r"\b\d{1,3}\s*(?:минут|мин)\b", normalized)
            or re.search(r"\b\d+(?:[.,]\d+)?\s*(?:час|часа|часов)\b", normalized)
            or any(phrase in normalized for phrase in ("полтора часа", "полчаса", "два часа", "три часа", "час"))
        )

    @classmethod
    def _compose_recurring_event_context(
        cls,
        command: str,
        history: list[dict[str, str]],
        *,
        base_request: str | None = None,
    ) -> str:
        user_messages = [
            str(item.get("content", ""))
            for item in history
            if item.get("role") == "user" and item.get("content")
        ]
        parts = [base_request] if base_request else []
        clean_command = command.strip()
        if re.fullmatch(r"\d{1,2}(?::\d{2})?", clean_command):
            value = clean_command
            if ":" not in value:
                value = f"{int(value):02d}:00"
            parts.append(f"в {value}")
        else:
            parts.append(command)

        if not cls._extract_weekday_indices(command):
            for value in reversed(user_messages):
                if cls._extract_weekday_indices(value):
                    parts.append(value)
                    break

        if not cls._has_explicit_event_time(command):
            time_hints = (
                "в районе обеда", "около обеда", "в обед", "днем", "днём",
                "в районе дня", "около полудня", "после обеда", "ближе к вечеру",
                "чуть позже", "попозже", "чуть пораньше", "немного раньше",
                "вечером", "утром", "с утра", "на твое усмотрение", "на твоё усмотрение",
            )
            for value in reversed(user_messages):
                if cls._has_explicit_event_time(value) or any(token in value.casefold() for token in time_hints):
                    parts.append(value)
                    break

        if not cls._has_explicit_duration(command):
            for value in reversed(user_messages):
                if cls._has_explicit_duration(value):
                    parts.append(value)
                    break

        unique_parts: list[str] = []
        for part in parts:
            if part and part not in unique_parts:
                unique_parts.append(part)
        return " ".join(unique_parts)

    @classmethod
    def _pending_recurring_request(cls, history: list[dict[str, str]]) -> str | None:
        last_assistant = next(
            (item.get("content", "") for item in reversed(history) if item.get("role") == "assistant"),
            "",
        ).casefold()
        pending_markers = (
            "уточните", "уточни", "в какое время", "какие конкретно дни",
            "укажите время", "укажите дни", "как часто", "на какие дни",
            "регулярные тренировки", "одноразовое событие", "не удалось обработать команду",
            "проверьте api-ключ", "уточните время", "начало каждой тренировки",
        )
        if not any(marker in last_assistant for marker in pending_markers):
            return None

        for item in reversed(history):
            if item.get("role") != "user":
                continue
            text = item.get("content", "")
            candidate = cls._preparse_explicit_recurring_activity(text)
            if candidate.intent == "create_event":
                return text
        return None

    @staticmethod
    def _event_title_from_command(command: str) -> str:
        text = normalise_text(command)
        known = (
            ("трениров", "Тренировка"),
            ("пробеж", "Пробежка"),
            ("йог", "Йога"),
            ("встреч", "Встреча"),
            ("заняти", "Занятие"),
            ("учеб", "Учёба"),
            ("работ", "Работа"),
            ("спорт", "Спорт"),
            ("урок", "Урок"),
            ("практик", "Практика"),
        )
        for token, title in known:
            if token in text:
                return title
        explicit_title = extract_event_title(command)
        if explicit_title:
            return explicit_title[:160]
        return "Событие"

    @classmethod
    def _build_event_records(
        cls, intent: CommandIntent, command: str, schedule: dict[str, Any]
    ) -> list[dict[str, Any]]:
        period = schedule.get("period", "Week") if isinstance(schedule, dict) else "Week"
        if period == "Day":
            raise ValueError("Это расписание рассчитано на один день. Для повторяющихся тренировок выберите расписание на неделю.")
        if period not in {"Week", "Month"}:
            raise ValueError("Не удалось определить период выбранного расписания.")

        text = command.casefold()
        sessions = intent.sessions_per_week or 1
        sessions = max(1, min(7, int(sessions)))
        aliases = {
            "понедельник": 0, "понедельника": 0, "пн": 0,
            "вторник": 1, "вторника": 1, "вт": 1,
            "среда": 2, "среду": 2, "среды": 2, "ср": 2,
            "четверг": 3, "четверга": 3, "чт": 3,
            "пятница": 4, "пятницу": 4, "пятницы": 4, "пт": 4,
            "суббота": 5, "субботу": 5, "сб": 5,
            "воскресенье": 6, "воскресенья": 6, "воскресенью": 6,
            "воскресеньям": 6, "вс": 6, "вск": 6, "вскр": 6,
        }
        explicit_days = cls._extract_weekday_indices(command)
        # Explicit calendar wording always outranks model-generated weekday indices.
        approved_days = explicit_days or intent.days_of_week
        if approved_days:
            chosen_days = sorted(set(int(day) for day in approved_days))
            if any(day < 0 or day > 6 for day in chosen_days):
                raise ValueError("В днях недели есть недопустимое значение.")
            has_group_days = bool(re.search(
                r"\b(?:каждый день|ежедневно|во все дни|все дни недели|во все будние дни|все будние дни|по будням|каждый будний день|каждые будни|в будние дни|по выходным|каждые выходные|в выходные дни|на выходных)\b",
                normalise_text(command),
            ))
            if has_group_days:
                explicit_frequency = re.search(
                    r"\b(?P<count>\d+|один|одна|одно|два|две|пару|три|четыре|пять|шесть|семь)\s*(?:раз(?:а|ов)?\s*)?(?:в|за)\s+недел",
                    normalise_text(command),
                )
                if explicit_frequency and sessions != len(chosen_days):
                    raise ValueError(
                        f"Указано {sessions} занятий в неделю, но выражение «{command.strip()}» задаёт {len(chosen_days)} дней. "
                        "Уточните, нужно ли распределить занятия по всем этим дням или выбрать конкретные дни."
                    )
                sessions = len(chosen_days)
            elif len(chosen_days) != sessions:
                raise ValueError(
                    f"Выбрано {len(chosen_days)} дней недели для {sessions} занятий. "
                    "Укажите ровно столько разных дней, сколько тренировок нужно добавить."
                )
        else:
            chosen_days = (
                [round(index * 6 / (sessions - 1)) for index in range(sessions)]
                if sessions > 1 else [3]
            )

        start = None
        end = None
        explicit_range = parse_time_range(command)
        text_normalized = normalise_text(command)
        if explicit_range:
            start, end = explicit_range
        else:
            # Natural-language periods from the user outrank times guessed by the LLM.
            if any(token in text_normalized for token in (
                "чуть позже", "немного позже", "попозже", "чуть попозже",
            )):
                start = 13 * 60
            elif "после обеда" in text_normalized:
                start = 14 * 60
            elif any(token in text_normalized for token in ("чуть пораньше", "немного раньше", "пораньше")):
                start = 11 * 60
            elif any(token in text_normalized for token in ("ближе к вечеру", "во второй половине дня")):
                start = 16 * 60
            elif any(token in text_normalized for token in (
                "в районе дня", "в районе обеда", "около обеда", "около полудня",
                "в обед", "днем", "днём", "дневное время", "середине дня",
            )):
                start = 12 * 60
            elif any(token in text_normalized for token in ("утром", "с утра")):
                start = 9 * 60
            elif "поздно вечером" in text_normalized:
                start = 20 * 60
            elif any(token in text_normalized for token in ("вечером", "вечернее время")):
                start = 18 * 60
            elif "ночью" in text_normalized:
                start = 0
            elif any(token in text_normalized for token in ("на твое усмотрение", "на твоё усмотрение", "как обычно")):
                start = 12 * 60

            # Exact user-entered clock time is next in priority; model suggestions are last.
            if start is None:
                start = parse_single_time(command)
            if start is None:
                start = parse_single_time(intent.event_start_time or "")
            if start is None and ("трениров" in text_normalized or "спорт" in text_normalized):
                start = 12 * 60
            if start is None:
                raise ValueError(
                    "Во сколько поставить событие? «В районе обеда» считаю временем около 12:00; можно назвать точное время."
                )

            # Trust duration only when it was explicitly given by the user.
            duration = parse_duration_minutes(command, default=60)
            end = start + duration
        if not (0 <= start < end <= 1440):
            raise ValueError("Укажите корректный интервал тренировки в пределах одного дня.")

        days = [week * 7 + day for week in range(4 if period == "Month" else 1) for day in chosen_days]
        if period == "Month" and max(days, default=0) >= 28:
            raise ValueError("Частота тренировок не помещается в выбранный месячный период.")

        title = (intent.title or cls._event_title_from_command(command)).strip()
        if "трениров" in text:
            title = "Тренировка"
        return [
            {
                "title": title,
                "description": "Повторяется каждую неделю" if period == "Week" else "Повторяется каждую неделю в рамках периода",
                "day_index": day,
                "start_time_in_minutes": day * 1440 + start,
                "end_time_in_minutes": day * 1440 + end,
                **({"color": intent.color} if intent.color else {}),
            }
            for day in days
        ]

    @staticmethod
    def _duration_from_command(text: str) -> int:
        return parse_duration_minutes(text)

    @classmethod
    def _format_created_events(cls, events: list[dict[str, Any]], schedule: dict[str, Any]) -> str:
        if not events:
            return "Не удалось добавить события в расписание."
        period = schedule.get("period", "Week") if isinstance(schedule, dict) else "Week"
        labels = cls.WEEKDAYS
        details = []
        for event in events:
            day = int(event.get("day_index", 0))
            start = int(event.get("start_time_in_minutes", 0)) % 1440
            end_absolute = int(event.get("end_time_in_minutes", 0))
            end_local = end_absolute % 1440
            end_label = "24:00" if end_local == 0 and end_absolute > int(event.get("start_time_in_minutes", 0)) else f"{end_local // 60:02d}:{end_local % 60:02d}"
            if period == "Month":
                week_number, weekday = divmod(day, 7)
                day_label = f"{labels[weekday]}, неделя {week_number + 1}"
            else:
                day_label = labels[day % 7]
            details.append(f"{day_label} {start // 60:02d}:{start % 60:02d}–{end_label}")
        title = events[0].get("title", "Событие")
        if period == "Week":
            cadence = "в неделю. Они будут повторяться в недельном расписании"
        else:
            weekly_count = max(1, len(events) // 4)
            cadence = (
                f"за четыре недели: частота — {weekly_count} "
                f"{cls._plural_ru(weekly_count, ('занятие', 'занятия', 'занятий'))} в неделю"
            )
        return (
            f"Добавил «{title}»: " + "; ".join(details) +
            f". Всего {len(events)} {cls._plural_ru(len(events), ('занятие', 'занятия', 'занятий'))} {cadence}. "
            "Это события с временем, а не дедлайны."
        )

    def _get_schedule_items(self, state: OrchestratorState) -> dict[str, Any]:
        schedule_id = state.get("schedule_id")
        if schedule_id is None:
            return {
                "task_result": {"success": False, "message": "Для планирования выберите расписание."},
                "status": "clarification_required",
                "message": "Сначала выберите расписание, для которого нужно построить план.",
            }

        result = self.task_agent.run_with_llm({
            "action": "get",
            "schedule_id": schedule_id,
            "item_type": "all",
        }, command=state["command"])
        return {
            "task_result": result,
            "agent_results": [{
                "agent": "TaskAgent",
                "action": "get",
                "status": "ok" if result.get("success") else "error",
            }],
        }

    def _run_planner(self, state: OrchestratorState) -> dict[str, Any]:
        context = self._planning_context(state)
        result = self.planner_agent.run_with_llm(context, command=state["command"])
        return {
            "planner_result": result,
            "agent_results": [{"agent": "PlannerAgent", "action": "plan", "status": result.get("status", "unknown")}],
        }

    def _run_conflict(self, state: OrchestratorState) -> dict[str, Any]:
        context = {
            **self._planning_context(state),
            "planner_result": state.get("planner_result", {}),
        }
        result = self.conflict_agent.run_with_llm(context, command=state["command"])
        return {
            "conflict_result": result,
            "agent_results": [{"agent": "ConflictAgent", "action": "check", "status": result.get("status", "unknown")}],
        }

    def _run_explanation(self, state: OrchestratorState) -> dict[str, Any]:
        context = {
            **self._planning_context(state),
            "planner_result": state.get("planner_result", {}),
            "conflict_result": state.get("conflict_result", {}),
        }
        result = self.explanation_agent.run_with_llm(context, command=state["command"])
        return {
            "explanation_result": result,
            "agent_results": [{"agent": "ExplanationAgent", "action": "explain", "status": result.get("status", "unknown")}],
        }

    def _finish_without_agent(self, state: OrchestratorState) -> dict[str, Any]:
        intent = state.get("intent")
        if intent is None:
            return {"status": "error", "message": "Не удалось определить намерение."}

        if intent.intent == "clarify":
            return {
                "status": "clarification_required",
                "message": intent.clarification_question or "Уточните, пожалуйста, что именно нужно сделать.",
            }
        if intent.intent == "unknown":
            return {
                "status": "not_implemented",
                "message": (
                    "Пока я умею работать с задачами, показывать расписание, "
                    "запускать планирование дня и проверять загруженность."
                ),
            }

        task_result = state.get("task_result", {})
        return {
            "status": state.get("status", "error"),
            "message": state.get("message") or task_result.get("message") or "Не удалось получить данные.",
        }

    def _finish_planning(self, state: OrchestratorState) -> dict[str, Any]:
        planner = state.get("planner_result", {})
        conflict = state.get("conflict_result", {})
        explanation = state.get("explanation_result", {})
        if planner.get("status") == "error":
            return {"status": "error", "message": planner.get("message", "PlannerAgent завершился с ошибкой.")}
        if conflict.get("status") == "error":
            return {"status": "error", "message": "Не удалось завершить проверку конфликтов расписания."}
        if not conflict.get("is_valid", True):
            status = "conflict"
        elif planner.get("status") == "needs_input":
            status = "needs_input"
        else:
            status = "ok"
        message = explanation.get("message") or planner.get("message") or "Проверка завершена."
        return {"status": status, "message": message}

    def _planning_context(self, state: OrchestratorState) -> dict[str, Any]:
        result = state.get("task_result", {})
        now = self._local_now()
        return {
            "intent": state["intent"].intent,
            "command": state["command"],
            "schedule_id": state.get("schedule_id"),
            "schedule": state.get("schedule_meta", {}),
            "items": result.get("items", []),
            "tasks": result.get("tasks", []),
            "events": result.get("events", []),
            "today": now.date().isoformat(),
            "current_time_minutes": now.hour * 60 + now.minute,
            "schedule_version_context": state.get("schedule_version_context", {}),
        }

    @staticmethod
    def _normalise_chat_history(value: Any) -> list[dict[str, str]]:
        if not isinstance(value, list):
            return []
        result: list[dict[str, str]] = []
        for item in value[-24:]:
            if not isinstance(item, dict):
                continue
            role = item.get("role")
            content = item.get("content")
            if role not in {"user", "assistant", "system"} or not isinstance(content, str):
                continue
            result.append({"role": role, "content": content[:1000]})
        return result

    @staticmethod
    def _plural_ru(number: int, forms: tuple[str, str, str]) -> str:
        number = abs(int(number))
        last_two = number % 100
        last = number % 10
        if 11 <= last_two <= 14:
            return forms[2]
        if last == 1:
            return forms[0]
        if 2 <= last <= 4:
            return forms[1]
        return forms[2]

    @staticmethod
    def _schedule_meta(value: Any) -> dict[str, Any]:
        if not isinstance(value, dict):
            return {}
        return {
            key: value[key]
            for key in ("id", "name", "period")
            if key in value
        }

    @staticmethod
    def _parse_schedule_id(value: Any) -> int | None:
        if value is None:
            return None
        if isinstance(value, bool):
            return None
        try:
            result = int(value)
        except (TypeError, ValueError, OverflowError):
            return None
        if result <= 0 or (isinstance(value, float) and not value.is_integer()):
            return None
        return result

    @staticmethod
    def _local_now() -> datetime:
        timezone_name = os.getenv("SECRETARY_TIMEZONE", "Europe/Amsterdam")
        try:
            return datetime.now(ZoneInfo(timezone_name))
        except ZoneInfoNotFoundError:
            return datetime.now().astimezone()

    @staticmethod
    def _result(status: str, message: str) -> dict[str, Any]:
        return {
            "status": status,
            "success": status == "ok",
            "message": message,
            "agents_called": [],
            "agent_results": [],
        }
