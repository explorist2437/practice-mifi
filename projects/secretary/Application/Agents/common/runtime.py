from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Type

from dotenv import load_dotenv
from pydantic import BaseModel


PROJECT_ROOT = Path(__file__).resolve().parents[3]
BASE_URL = "https://foundation-models.api.cloud.ru/v1"
DEFAULT_MODEL = "Qwen/Qwen3.6-35B-A3B"

AGENT_PROFILES = {
    "orchestrator": {"temperature": 0.0, "top_p": 0.25, "top_k": 40, "max_tokens": 1200},
    "task": {"temperature": 0.0, "top_p": 0.25, "top_k": 20, "max_tokens": 800},
    "planner": {"temperature": 0.1, "top_p": 0.35, "top_k": 30, "max_tokens": 1000},
    "conflict": {"temperature": 0.0, "top_p": 0.25, "top_k": 20, "max_tokens": 800},
    "explanation": {"temperature": 0.1, "top_p": 0.35, "top_k": 40, "max_tokens": 500},
    "schedule_optimizer": {"temperature": 0.0, "top_p": 0.2, "top_k": 20, "max_tokens": 700},
}


@dataclass(frozen=True)
class AgentSettings:
    agent: str
    api_key: str
    model: str
    temperature: float
    top_p: float
    top_k: int
    max_tokens: int
    sampling_mode: str


class AgentRuntimeError(RuntimeError):
    pass


def load_agent_settings(agent_name: str) -> AgentSettings:
    agent = agent_name.strip().lower()
    if agent not in AGENT_PROFILES:
        raise ValueError(f"Неизвестный агент: {agent_name}")

    load_dotenv(PROJECT_ROOT / ".env", override=False)
    prefix = agent.upper()
    profile = AGENT_PROFILES[agent]
    api_key = os.getenv("CLOUD_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError(
            "Не найден CLOUD_API_KEY. Создайте .env по образцу .env.example."
        )

    from Application.Database.model_settings import canonicalize_model_id, get_selected_model

    selected_model = get_selected_model()
    default_model = canonicalize_model_id(os.getenv("CLOUD_MODEL", DEFAULT_MODEL).strip() or DEFAULT_MODEL)
    agent_model = canonicalize_model_id(os.getenv(f"{prefix}_MODEL", "").strip()) if os.getenv(f"{prefix}_MODEL", "").strip() else ""
    model = selected_model or agent_model or default_model
    temperature = _float_setting(f"{prefix}_TEMPERATURE", profile["temperature"], 0.0, 2.0)
    top_p = _float_setting(f"{prefix}_TOP_P", profile["top_p"], 0.0, 1.0)
    top_k = _int_setting(f"{prefix}_TOP_K", profile["top_k"], 1, 200)
    max_tokens = _int_setting(f"{prefix}_MAX_TOKENS", profile["max_tokens"], 64, 8192)
    sampling_mode = os.getenv("CLOUD_SAMPLING_MODE", "top_p").strip().lower()
    if sampling_mode not in {"top_p", "top_k"}:
        raise RuntimeError("CLOUD_SAMPLING_MODE должен быть top_p или top_k.")

    return AgentSettings(
        agent=agent,
        api_key=api_key,
        model=model,
        temperature=temperature,
        top_p=top_p,
        top_k=top_k,
        max_tokens=max_tokens,
        sampling_mode=sampling_mode,
    )


def create_agent_llm(agent_name: str):
    try:
        from langchain_openai import ChatOpenAI
    except ImportError as exc:
        raise RuntimeError(
            "Не установлены зависимости LangChain. Выполните: python -m pip install -r requirements.txt"
        ) from exc

    settings = load_agent_settings(agent_name)
    options: dict[str, Any] = {
        "api_key": settings.api_key,
        "base_url": BASE_URL,
        "model": settings.model,
        "temperature": settings.temperature,
        "max_tokens": settings.max_tokens,
        "timeout": 45,
        "max_retries": 1,
        "use_responses_api": False,
    }
    if settings.sampling_mode == "top_p":
        options["top_p"] = settings.top_p
    else:
        options["extra_body"] = {"top_k": settings.top_k}
    return ChatOpenAI(**options)


def run_tool_once(
    *,
    llm: Any,
    tool: Any,
    system_prompt: str,
    user_content: str,
    args_schema: Type[BaseModel],
) -> Any:
    """Выполняет один разрешённый вызов инструмента с проверкой схемы."""
    try:
        from langchain_core.messages import HumanMessage, SystemMessage
    except ImportError as exc:
        raise AgentRuntimeError("Не установлен langchain-core.") from exc

    try:
        response = llm.bind_tools([tool], tool_choice=tool.name).invoke([
            SystemMessage(content=system_prompt),
            HumanMessage(content=user_content),
        ])
    except Exception as exc:
        raise AgentRuntimeError(f"Не удалось получить вызов инструмента: {exc}") from exc

    calls = getattr(response, "tool_calls", None) or []
    if len(calls) != 1:
        raise AgentRuntimeError("Модель должна вернуть ровно один вызов инструмента.")

    call = calls[0]
    if call.get("name") != tool.name:
        raise AgentRuntimeError("Модель выбрала недопустимый инструмент.")

    try:
        arguments = args_schema.model_validate(call.get("args") or {})
        return tool.invoke(arguments.model_dump(exclude_none=True))
    except Exception as exc:
        raise AgentRuntimeError(f"Аргументы инструмента не прошли проверку: {exc}") from exc


def _float_setting(name: str, default: float, minimum: float, maximum: float) -> float:
    raw = os.getenv(name)
    try:
        value = default if raw is None or raw.strip() == "" else float(raw)
    except ValueError as exc:
        raise RuntimeError(f"{name} должен быть числом.") from exc
    if not minimum <= value <= maximum:
        raise RuntimeError(f"{name} должен находиться в диапазоне {minimum}–{maximum}.")
    return value


def _int_setting(name: str, default: int, minimum: int, maximum: int) -> int:
    raw = os.getenv(name)
    try:
        value = default if raw is None or raw.strip() == "" else int(raw)
    except ValueError as exc:
        raise RuntimeError(f"{name} должен быть целым числом.") from exc
    if not minimum <= value <= maximum:
        raise RuntimeError(f"{name} должен находиться в диапазоне {minimum}–{maximum}.")
    return value
