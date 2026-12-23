"""Portable benchmark tests. No Cloud.ru calls or real credentials."""
import csv
import sys

import pytest

from backend.config import DEFAULT_BASE_URL
from evaluation import comparison, run_eval
from results import benchmark, verify
from tests.fake_llm import fake_llm


def test_rules_reproduce_reference(tmp_path, monkeypatch):
    monkeypatch.setattr(run_eval, "WORKERS", 1)
    result = run_eval.evaluate(None, tmp_path)
    assert comparison.metrics(result) == comparison.metrics(comparison.load("rules.json"))
    assert [result[k]["n"] for k in ("router", "phrases", "memory", "sessions", "dialogs")] == [40, 40, 60, 10, 10]
    assert benchmark.control(tmp_path) == (15, 15)
    benchmark.report(tmp_path, result, (15, 15))
    with (tmp_path / "comparison.csv").open(encoding="utf-8") as file:
        metrics = {row["metric"]: row for row in csv.DictReader(file)}
    assert metrics["all_topics_f1"]["current_run_pct"] == "16.3"
    assert metrics["all_topics_f1"]["reported_gigachat_pct"] == "100.0"
    assert metrics["sessions"]["current_run_pct"] == "20.0"
    assert verify.verify(tmp_path)["routing"] == 72.5
    output = tmp_path / "rules_router.csv"
    output.write_text(output.read_text(encoding="utf-8").replace(",curriculum,False", ",speaking,False", 1),
                      encoding="utf-8")
    with pytest.raises(ValueError, match="router.correct"):
        verify.verify(tmp_path)


def test_no_predictions_does_not_inflate_precision():
    data = comparison.load("rules.json")
    data["memory"].update(saved=0, topic_correct=0, tp=0, fp=0, fn=45)
    metrics = comparison.metrics(data)
    assert metrics["memory_precision"] is None
    assert metrics["all_topics_f1"] == 0
    assert metrics["correct_topic"] == 0


def test_key_is_scoped_to_api(monkeypatch):
    monkeypatch.setenv("CLOUD_API_KEY", "cloud-test-value")
    monkeypatch.setenv("BENCHMARK_API_KEY", "custom-test-value")
    assert benchmark.model_settings("model", DEFAULT_BASE_URL, False).api_key == "cloud-test-value"
    assert benchmark.model_settings("model", "https://example.test/v1", False).api_key == "custom-test-value"
    assert benchmark.model_settings("model", "http://localhost:9000/v1", True).api_key == "local"
    for url in ["http://example.test", "https://example.test/v1?key=test", "https://user:test@example.test"]:
        with pytest.raises(SystemExit):
            benchmark.model_settings("model", url, False)


def test_api_check_no_outputs_or_secrets(tmp_path, monkeypatch, capsys):
    monkeypatch.setattr(benchmark, "HERE", tmp_path)
    monkeypatch.setenv("BENCHMARK_API_KEY", "test-only-value")
    with fake_llm() as fake:
        monkeypatch.setattr(sys, "argv", ["benchmark", "--model", "custom", "--base-url", fake.url, "--check"])
        benchmark.main()
        assert len(fake.requests) == 2
        assert all(r["model"] == "custom" for r in fake.requests)
        fake.status = 401
        with pytest.raises(SystemExit, match="401") as failed:
            benchmark.main()
        assert "test-only-value" not in str(failed.value) + capsys.readouterr().out
        assert not list(tmp_path.iterdir())


def test_over_ten_percent_failures_have_no_summary(tmp_path, monkeypatch):
    monkeypatch.setattr(run_eval, "WORKERS", 1)
    class Unavailable:
        def structured(self, *args, **kwargs):
            from backend.llm import LLMError
            raise LLMError("offline test")

    with pytest.raises(SystemExit, match="140"):
        run_eval.evaluate(Unavailable(), tmp_path, retries=1)
    assert (tmp_path / "llm_topics_attempt_2.csv").is_file()
    assert not (tmp_path / "llm.json").exists()
