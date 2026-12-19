from __future__ import annotations

import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from Application.Database import model_settings
from Application.Agents.common.runtime import load_agent_settings


class ModelSettingsTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp_dir = tempfile.TemporaryDirectory()
        self.file_patch = patch.object(
            model_settings, "MODEL_SETTINGS_FILE", Path(self.temp_dir.name) / "model.json"
        )
        self.file_patch.start()

    def tearDown(self) -> None:
        self.file_patch.stop()
        self.temp_dir.cleanup()

    def test_selected_model_is_persisted_and_validated(self) -> None:
        self.assertIsNone(model_settings.get_selected_model())
        selected = model_settings.set_selected_model("ai-sage/GigaChat3-10B-A1.8B")
        self.assertEqual(selected["provider"], "GigaChat")
        self.assertEqual(model_settings.get_selected_model(), "ai-sage/GigaChat3-10B-A1.8B")
        with self.assertRaises(ValueError):
            model_settings.set_selected_model("not-a-real-model")
        model_settings.clear_selected_model()
        self.assertIsNone(model_settings.get_selected_model())

    def test_five_models_are_ordered_from_basic_to_premium(self) -> None:
        options = model_settings.MODEL_OPTIONS
        self.assertEqual(len(options), 5)
        self.assertEqual(options[0]["id"], "ai-sage/GigaChat3-10B-A1.8B")
        self.assertEqual(options[-1]["id"], "openai/gpt-5.5-pro")
        self.assertGreater(float(options[-1]["output_price_value"]), 1500)
        self.assertEqual(options[0]["quality"], "#E45B5B")
        self.assertEqual(options[-1]["quality"], "#35B982")

    def test_legacy_selected_model_is_migrated(self) -> None:
        model_settings.MODEL_SETTINGS_FILE.write_text(
            '{"model": "deepseek/deepseek-v3.2"}', encoding="utf-8"
        )
        self.assertEqual(
            model_settings.get_selected_model(),
            "deepseek-ai/DeepSeek-V4-Pro",
        )

    def test_selected_model_overrides_env_for_every_agent_without_sharing_profiles(self) -> None:
        model_settings.set_selected_model("deepseek-ai/DeepSeek-V4-Pro")
        with patch.dict("os.environ", {
            "CLOUD_API_KEY": "test-key",
            "CLOUD_MODEL": "openai/gpt-5-mini",
            "TASK_MODEL": "openai/gpt-4o-mini",
            "TASK_TEMPERATURE": "0.0",
        }, clear=True):
            task = load_agent_settings("task")
            planner = load_agent_settings("planner")
        self.assertEqual(task.model, "deepseek-ai/DeepSeek-V4-Pro")
        self.assertEqual(planner.model, "deepseek-ai/DeepSeek-V4-Pro")
        self.assertNotEqual(task.max_tokens, planner.max_tokens)


if __name__ == "__main__":
    unittest.main()
