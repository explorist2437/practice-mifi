from __future__ import annotations

import unittest

from Application.Agents.ExplanationAgent.Agent import ExplanationAgent


class ExplanationAgentQualityTests(unittest.TestCase):
    def test_rewrite_keeps_all_numbers_and_times(self) -> None:
        canonical = "Добавил «Тренировка»: понедельник 12:00–13:00; среда 12:00–13:00."
        good = "Тренировки добавлены: понедельник и среда, с 12:00 до 13:00."
        self.assertTrue(ExplanationAgent._is_sane_rewrite(good, canonical))

    def test_rejects_new_numbers(self) -> None:
        canonical = "Занято 2 часа."
        candidate = "Занято 2 часа из 8 возможных."
        self.assertFalse(ExplanationAgent._is_sane_rewrite(candidate, canonical))

    def test_rejects_long_or_non_russian_answer(self) -> None:
        self.assertFalse(ExplanationAgent._is_sane_rewrite("Here is the final result.", "Результат готов."))
        self.assertFalse(ExplanationAgent._is_sane_rewrite("Слово " * 100, "Коротко."))

    def test_rejects_added_weekday_or_ai_boilerplate(self) -> None:
        canonical = "Добавил тренировку: понедельник 12:00–13:00."
        self.assertFalse(ExplanationAgent._is_sane_rewrite("Добавил тренировку: вторник 12:00–13:00.", canonical))
        self.assertFalse(ExplanationAgent._is_sane_rewrite("Добавил тренировку: понедельник и вторник 12:00–13:00.", canonical))
        self.assertFalse(ExplanationAgent._is_sane_rewrite("Как языковая модель, я добавил тренировку на понедельник 12:00–13:00.", canonical))

    def test_rejects_changed_quoted_item_title(self) -> None:
        canonical = "Добавил событие «Тренировка»: понедельник 12:00–13:00."
        candidate = "Добавил событие «Йога»: понедельник 12:00–13:00."
        self.assertFalse(ExplanationAgent._is_sane_rewrite(candidate, canonical))


if __name__ == "__main__":
    unittest.main()
