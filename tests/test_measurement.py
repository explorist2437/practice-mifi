from evaluation import run_eval


def test_retries_only_fallbacks_and_retains_successful_wrong_answers(monkeypatch):
    attempts = []
    monkeypatch.setattr(run_eval, "WORKERS", 1)
    monkeypatch.setattr(run_eval, "save_rows", lambda name, rows: attempts.append((name, rows)))
    calls = []

    def classify(item):
        calls.append(item)
        return {"actual": "wrong", "failed": item == "fallback" and calls.count(item) == 1}

    rows = run_eval.parallel(classify, ["ok", "fallback"], audit="example", retries=2)
    assert calls == ["ok", "fallback", "fallback"]
    assert attempts[0][1][1]["failed"] and not attempts[1][1][0]["failed"]
    assert rows == [{"actual":"wrong", "failed":False}] * 2
    # Session evaluation passes a view over the scenario mapping.
    assert run_eval.parallel(lambda pair: pair[1], {"2A":"example"}.items()) == ["example"]
