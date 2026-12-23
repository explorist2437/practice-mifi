"""Граф LangGraph: порядок работы пяти агентов.

START ─┬─> router ─┬─> dispatch ─> speaking | curriculum | srs | memory_report ─> END
       └─> memory ─┘
Диспетчер и аналитик ошибок работают параллельно, поэтому ученик ждёт меньше.
"""
import time
from functools import partial

from langgraph.graph import END, START, StateGraph

from .agents import curriculum, memory, practice, router, speaking
from .agents.base import Tools, TutorState

ANSWERS = {"speaking": speaking.run, "curriculum": curriculum.run, "srs": practice.run, "memory_report": memory.report}


def build_graph(tools: Tools):
    graph = StateGraph(TutorState)
    graph.add_node("router", partial(router.run, tools=tools))
    graph.add_node("memory", partial(memory.run, tools=tools))
    graph.add_node("dispatch", lambda state: {})
    graph.add_edge(START, "router")
    graph.add_edge(START, "memory")
    graph.add_edge(["router", "memory"], "dispatch")  # ждём обоих
    for name, run in ANSWERS.items():
        graph.add_node(name, partial(run, tools=tools))
        graph.add_edge(name, END)
    graph.add_conditional_edges("dispatch", lambda s: "memory_report" if s["route"] == "memory" else s["route"],
                                list(ANSWERS))
    return graph.compile()


class Tutor:
    """Одно сообщение ученика: запуск графа, сохранение диалога, замер времени."""

    def __init__(self, tools: Tools):
        self.tools = tools
        self.graph = build_graph(tools)

    def ask(self, student: str, session: str, text: str, lesson_id: str = "", mode: str = "auto") -> dict:
        started = time.perf_counter()
        state = self.graph.invoke({"student": student, "session": session, "text": text, "lesson_id": lesson_id,
                                   "mode": mode, "log": [], "tokens": 0, "fallbacks": []})
        self.tools.storage.add_message(student, session, "user", text)
        self.tools.storage.add_message(student, session, "assistant", state["reply"], state["agent"])
        return {"reply": state["reply"], "agent": state["agent"], "route": state["route"], "card": state.get("card"),
                "errors": state["errors"], "log": state["log"], "tokens": state["tokens"],
                "fallbacks": state["fallbacks"], "ai": bool(self.tools.llm) and not state["fallbacks"],
                "seconds": round(time.perf_counter() - started, 2)}
