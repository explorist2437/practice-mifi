"""Имитация API Cloud.ru для тестов. Отвечает заранее заданными данными и НЕ участвует в расчёте метрик."""
import json
import threading
from contextlib import contextmanager
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from backend import rules

EXERCISE = {"question": "Yesterday she ___ a letter.", "options": ["wrote", "writes", "has written", "write"],
            "correct": "wrote", "explanation": "Yesterday требует Past Simple."}


def answer(schema: str, user: str, fake) -> dict:
    if schema == "Route":
        return {"agent": rules.route(user), "topic_id": "3B" if "артикл" in user.lower() else "none"}
    if schema == "Analysis":
        errors = []
        if "goed" in user:
            errors.append({"topic_id": "5A", "mistake": "I goed", "correction": "I went",
                           "explanation": "Go — неправильный глагол.", "severity": 2})
            # Выдуманная цитата: проверка в коде обязана её отбросить.
            errors.append({"topic_id": "3B", "mistake": "a informations", "correction": "information",
                           "explanation": "Такого в тексте нет.", "severity": 3})
        return {"errors": errors}
    if schema == "Exercise":
        return EXERCISE
    if schema == "Solution":
        return {"answer": fake.solver_answer}
    return {"word": "fox"}


class Fake:
    status, use_tools, solver_answer, reply = 200, True, "wrote", "Nice! What did you do next?"

    def __init__(self):
        self.requests = []


@contextmanager
def fake_llm():
    fake = Fake()

    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *args):
            pass

        def do_POST(self):
            body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            fake.requests.append(body)
            system, user = body["messages"][0]["content"], body["messages"][-1]["content"]
            message, tools = {"role": "assistant", "content": fake.reply}, body.get("tools")
            if tools:
                name = tools[0]["function"]["name"]
                data = json.dumps(answer(name, user, fake), ensure_ascii=False)
                if fake.use_tools:
                    message = {"role": "assistant", "content": None, "tool_calls": [
                        {"id": "1", "type": "function", "function": {"name": name, "arguments": data}}]}
            elif "Ответь только JSON" in system:
                name = json.loads(system[system.rindex("по схеме:\n") + 10:])["title"]
                message["content"] = "```json\n" + json.dumps(answer(name, user, fake), ensure_ascii=False) + "\n```"
            out = {"id": "x", "object": "chat.completion", "created": 0, "model": body["model"],
                   "choices": [{"index": 0, "message": message, "finish_reason": "stop"}],
                   "usage": {"prompt_tokens": 10, "completion_tokens": 5, "total_tokens": 15}}
            if fake.status != 200:
                out = {"error": {"message": "fake"}}
            data = json.dumps(out).encode()
            self.send_response(fake.status)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

    with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        fake.url = f"http://127.0.0.1:{server.server_port}/v1"
        try:
            yield fake
        finally:
            server.shutdown()
