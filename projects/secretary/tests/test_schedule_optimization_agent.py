from __future__ import annotations

import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from Application.Agents.OrchestratorAgent.Agent import OrchestratorAgent
from Application.Agents.ScheduleOptimizationAgent.Agent import ScheduleOptimizationAgent
from Application.Database import database


class ScheduleOptimizationTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp_dir = tempfile.TemporaryDirectory()
        self.data_file = Path(self.temp_dir.name) / "schedules.json"
        self.file_patch = patch.object(database, "SCHEDULES_FILE", self.data_file)
        self.file_patch.start()
        database.ensure_data_file()
        self.schedule_id = database.create_schedule("Неделя", "Week")["id"]

    def tearDown(self) -> None:
        self.file_patch.stop()
        self.temp_dir.cleanup()

    def add_event(self, title: str, day: int, start: int, end: int, color: str) -> dict:
        return database.add_event(self.schedule_id, {
            "title": title,
            "description": f"Описание {title}",
            "day_index": day,
            "start_time_in_minutes": day * 1440 + start,
            "end_time_in_minutes": day * 1440 + end,
            "color": color,
        })

    def test_rebalance_moves_only_overflow_and_preserves_event_fields(self) -> None:
        first = self.add_event("Лекция", 0, 9 * 60, 10 * 60, "#A78BFA")
        second = self.add_event("Тренировка", 0, 12 * 60, 13 * 60, "#FB923C")
        other = self.add_event("Встреча", 1, 10 * 60, 11 * 60, "#2DD4BF")
        deadline = database.create_task(self.schedule_id, {
            "title": "Сдать код", "deadline": "2026-12-20", "priority": "high",
        })
        before_ids = {item["id"] for item in database.get_events(self.schedule_id)}

        result = database.rebalance_events(self.schedule_id, max_events_per_day=1)

        self.assertTrue(result["success"])
        self.assertEqual(result["moved_count"], 1)
        events = database.get_events(self.schedule_id)
        self.assertEqual({item["id"] for item in events}, before_ids)
        counts = {}
        for item in events:
            counts[item["day_index"]] = counts.get(item["day_index"], 0) + 1
        self.assertTrue(all(count <= 1 for count in counts.values()))

        by_id = {item["id"]: item for item in events}
        self.assertEqual(by_id[first["id"]]["day_index"], 0)
        self.assertEqual(by_id[other["id"]]["day_index"], 1)
        moved = by_id[second["id"]]
        self.assertNotEqual(moved["day_index"], 0)
        self.assertEqual(moved["title"], "Тренировка")
        self.assertEqual(moved["description"], "Описание Тренировка")
        self.assertEqual(moved["color"], "#FB923C")
        self.assertEqual(moved["start_time_in_minutes"] % 1440, 12 * 60)
        self.assertEqual(moved["end_time_in_minutes"] - moved["start_time_in_minutes"], 60)
        self.assertEqual(database.get_task(self.schedule_id, deadline["id"])["title"], "Сдать код")

    def test_existing_monday_item_plus_weekday_series_becomes_one_event_per_day(self) -> None:
        self.add_event("Существующее событие", 0, 9 * 60, 10 * 60, "#A78BFA")
        for day in range(5):
            self.add_event("Тренировка", day, 12 * 60, 14 * 60, "#FB923C")
        before = database.get_events(self.schedule_id)
        before_ids = {item["id"] for item in before}

        result = database.rebalance_events(self.schedule_id, max_events_per_day=1)

        after = database.get_events(self.schedule_id)
        counts = {}
        for item in after:
            counts[item["day_index"]] = counts.get(item["day_index"], 0) + 1
        self.assertTrue(result["success"], result)
        self.assertEqual(len(after), 6)
        self.assertEqual({item["id"] for item in after}, before_ids)
        self.assertTrue(all(count <= 1 for count in counts.values()), counts)
        self.assertEqual(counts.get(0), 1)
        self.assertEqual(counts.get(1), 1)
        self.assertEqual(counts.get(2), 1)
        self.assertEqual(counts.get(3), 1)
        self.assertEqual(counts.get(4), 1)
        self.assertEqual(counts.get(5, 0) + counts.get(6, 0), 1)
        moved = next(item for item in after if item["title"] == "Существующее событие")
        self.assertEqual(moved["day_index"], 0)
        workouts = [item for item in after if item["title"] == "Тренировка"]
        self.assertEqual(len(workouts), 5)
        for item in workouts:
            self.assertEqual(item["start_time_in_minutes"] % 1440, 12 * 60)
            self.assertEqual(item["end_time_in_minutes"] - item["start_time_in_minutes"], 120)
            self.assertEqual(item["color"], "#FB923C")

    def test_rebalance_is_idempotent(self) -> None:
        self.add_event("A", 0, 9 * 60, 10 * 60, "#A78BFA")
        self.add_event("B", 0, 11 * 60, 12 * 60, "#FB923C")
        first = database.rebalance_events(self.schedule_id)
        second = database.rebalance_events(self.schedule_id)
        self.assertEqual(first["moved_count"], 1)
        self.assertFalse(second["changed"])
        self.assertEqual(second["moved_count"], 0)

    def test_over_capacity_fails_without_modifying_schedule(self) -> None:
        for index in range(8):
            self.add_event(f"Событие {index}", index % 7, 9 * 60 + index, 10 * 60 + index, "#38BDF8")
        before = database.get_schedule(self.schedule_id)["events"]
        with self.assertRaises(ValueError):
            database.rebalance_events(self.schedule_id, max_events_per_day=1)
        after = database.get_schedule(self.schedule_id)["events"]
        self.assertEqual(before, after)

    def test_day_schedule_reports_impossible_capacity(self) -> None:
        day_schedule = database.create_schedule("День", "Day")
        database.add_event(day_schedule["id"], {
            "title": "A", "start_time_in_minutes": 600, "end_time_in_minutes": 660,
        })
        database.add_event(day_schedule["id"], {
            "title": "B", "start_time_in_minutes": 720, "end_time_in_minutes": 780,
        })
        with self.assertRaisesRegex(ValueError, "максимум 1 мест"):
            database.rebalance_events(day_schedule["id"], max_events_per_day=1)

    def test_agent_has_deterministic_fallback_when_llm_is_disabled(self) -> None:
        self.add_event("A", 0, 600, 660, "#A78BFA")
        self.add_event("B", 0, 720, 780, "#FB923C")
        agent = ScheduleOptimizationAgent(enable_llm=False)
        result = agent.run_with_llm({"schedule_id": self.schedule_id}, command="разбей события")
        self.assertTrue(result["success"])
        self.assertEqual(result["agent"], "ScheduleOptimizationAgent")
        self.assertEqual(result["moved_count"], 1)
        self.assertIsNone(result["fallback"])

    def test_orchestrator_routes_both_natural_phrasings_to_optimizer(self) -> None:
        self.add_event("Первое", 0, 600, 660, "#A78BFA")
        self.add_event("Второе", 0, 720, 780, "#FB923C")
        commands = [
            "в понедельник теперь два события, разбей их как-то по неделе, чтобы в каждый день было не более одного события",
            "сделай так, чтобы в каждый из дней было не более одного события",
        ]
        orchestrator = OrchestratorAgent(enable_agent_llms=False)
        for command in commands:
            self.assertTrue(orchestrator._is_rebalance_schedule_command(command), command)
        result = orchestrator.run({
            "command": commands[0],
            "schedule_id": self.schedule_id,
            "schedule": {"id": self.schedule_id, "period": "Week"},
        })
        self.assertTrue(result["success"], result)
        self.assertEqual(result["intent"]["intent"], "rebalance_schedule")
        self.assertEqual(result["agents_called"], ["ScheduleOptimizationAgent"])
        self.assertEqual(len(database.get_events(self.schedule_id)), 2)
        self.assertEqual(len({item["day_index"] for item in database.get_events(self.schedule_id)}), 2)


if __name__ == "__main__":
    unittest.main()
