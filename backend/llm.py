"""Единственное место, где код обращается к языковой модели (через LangChain)."""
import json
import re

from langchain_core.messages import AIMessage, HumanMessage, SystemMessage
from langchain_openai import ChatOpenAI
from pydantic import BaseModel

from .config import Settings


class LLMError(RuntimeError):
    """Модель недоступна или вернула непригодный ответ."""


def explain_error(exc: Exception) -> str:
    """Короткая причина сбоя на русском для человека, который запускает проект."""
    status = getattr(exc, "status_code", None)
    known = {
        401: "ключ API не принят (401): проверьте CLOUD_API_KEY в файле .env",
        402: "на балансе Cloud.ru нет средств (402)",
        403: "у ключа нет доступа к модели (403)",
        404: "модель не найдена (404): проверьте CLOUD_MODEL в файле .env",
        429: "слишком много запросов или исчерпан лимит (429)",
    }
    if status in known:
        return known[status]
    name = type(exc).__name__
    if "Timeout" in name:
        return "модель не ответила вовремя"
    if "Connection" in name:
        return "нет связи с сервером модели: проверьте интернет и CLOUD_BASE_URL"
    return f"{name}{f' ({status})' if status else ''}"


def _tokens(message) -> int:
    return (getattr(message, "usage_metadata", None) or {}).get("total_tokens", 0)


def _text(message) -> str:
    content = message.content
    if isinstance(content, list):
        content = "".join(p.get("text", "") if isinstance(p, dict) else str(p) for p in content)
    # Рассуждающие модели иногда присылают черновик внутри <think>.
    return re.sub(r"<think>.*?</think>", "", content, flags=re.S).strip()


class LLM:
    def __init__(self, settings: Settings):
        self.settings = settings

    def _model(self, temperature: float, max_tokens: int) -> ChatOpenAI:
        return ChatOpenAI(api_key=self.settings.api_key, base_url=self.settings.base_url,
                          model=self.settings.model, temperature=temperature, max_tokens=max_tokens,
                          timeout=45, max_retries=2, use_responses_api=False)

    def chat(self, system: str, messages: list[dict], temperature=0.4, max_tokens=700) -> tuple[str, int]:
        """Обычный текстовый ответ. Возвращает (текст, число токенов)."""
        kinds = {"user": HumanMessage, "assistant": AIMessage}
        prompt = [SystemMessage(content=system)] + [kinds[m["role"]](content=m["text"]) for m in messages]
        try:
            answer = self._model(temperature, max_tokens).invoke(prompt)
        except Exception as exc:
            raise LLMError(explain_error(exc)) from exc
        text = _text(answer)
        if not text:
            raise LLMError("модель вернула пустой ответ")
        return text, _tokens(answer)

    def structured(self, system: str, user: str, schema: type[BaseModel],
                   temperature=0.0, max_tokens=900) -> tuple[BaseModel, int]:
        """Ответ строго по Pydantic-схеме через function calling.

        Если модель не вызвала функцию, просим тот же ответ обычным JSON и снова проверяем схемой.
        """
        model = self._model(temperature, max_tokens)
        prompt = [SystemMessage(content=system), HumanMessage(content=user)]
        used = 0
        try:
            result = model.with_structured_output(schema, method="function_calling", include_raw=True).invoke(prompt)
            used = _tokens(result["raw"])
            if result["parsed"] is not None:
                return result["parsed"], used
        except Exception as exc:
            # Ошибки ключа, баланса и связи повторный запрос не исправит.
            if getattr(exc, "status_code", None) not in (400, 422):
                raise LLMError(explain_error(exc)) from exc
        prompt[0] = SystemMessage(content=system + "\n\nОтветь только JSON-объектом по схеме:\n"
                                  + json.dumps(schema.model_json_schema(), ensure_ascii=False))
        try:
            raw = model.invoke(prompt)
            used += _tokens(raw)
            text = _text(raw)
            return schema.model_validate_json(text[text.index("{"):text.rindex("}") + 1]), used
        except Exception as exc:
            raise LLMError(f"ответ не прошёл проверку схемы: {explain_error(exc)}") from exc
