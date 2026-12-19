from __future__ import annotations

import os
import sys
import types
import unittest
from types import SimpleNamespace
from unittest.mock import patch

from pydantic import BaseModel

from Application.Agents.common.runtime import (
    AGENT_PROFILES,
    AgentRuntimeError,
    create_agent_llm,
    load_agent_settings,
    run_tool_once,
)


class ToolArgs(BaseModel):
    value: int


class FakeTool:
    name = "approved_tool"

    def invoke(self, arguments):
        return arguments


class FakeLLM:
    def __init__(self, calls):
        self.calls = calls
        self.expected_tool = None

    def bind_tools(self, tools, tool_choice):
        self.expected_tool = (tools[0].name, tool_choice)
        return self

    def invoke(self, messages):
        return SimpleNamespace(tool_calls=self.calls)


class AgentRuntimeTests(unittest.TestCase):
    def test_every_agent_has_an_independent_profile(self):
        self.assertEqual(
            set(AGENT_PROFILES),
            {"orchestrator", "task", "planner", "conflict", "explanation", "schedule_optimizer"},
        )
        self.assertEqual(len({profile["temperature"] for profile in AGENT_PROFILES.values()}), 2)

    def test_agent_settings_read_individual_overrides(self):
        env = {
            "CLOUD_API_KEY": "test-key",
            "CLOUD_MODEL": "test/model",
            "PLANNER_TEMPERATURE": "0.2",
            "PLANNER_TOP_P": "0.4",
            "PLANNER_TOP_K": "25",
            "PLANNER_MAX_TOKENS": "700",
        }
        with patch.dict(os.environ, env, clear=True):
            settings = load_agent_settings("planner")
        self.assertEqual(settings.model, "test/model")
        self.assertEqual(settings.temperature, 0.2)
        self.assertEqual(settings.top_p, 0.4)
        self.assertEqual(settings.top_k, 25)
        self.assertEqual(settings.max_tokens, 700)
        self.assertEqual(settings.sampling_mode, "top_p")

    def test_top_k_mode_is_opt_in_and_mutually_exclusive(self):
        with patch.dict(os.environ, {"CLOUD_API_KEY": "test-key", "CLOUD_SAMPLING_MODE": "top_k"}, clear=True):
            settings = load_agent_settings("task")
        self.assertEqual(settings.sampling_mode, "top_k")

    def test_rejects_out_of_range_sampling_settings(self):
        with patch.dict(os.environ, {"CLOUD_API_KEY": "test-key", "TASK_TOP_P": "1.5"}, clear=True):
            with self.assertRaises(RuntimeError):
                load_agent_settings("task")

    def test_llm_factory_sends_only_the_selected_sampling_parameter(self):
        module = types.ModuleType("langchain_openai")
        captured = {}

        class FakeChatOpenAI:
            def __init__(self, **kwargs):
                captured.update(kwargs)

        module.ChatOpenAI = FakeChatOpenAI
        with patch.dict(sys.modules, {"langchain_openai": module}):
            with patch.dict(os.environ, {
                "CLOUD_API_KEY": "test-key",
                "CLOUD_MODEL": "test/model",
                "CLOUD_SAMPLING_MODE": "top_p",
            }, clear=True):
                create_agent_llm("orchestrator")
                self.assertIn("top_p", captured)
                self.assertNotIn("extra_body", captured)
            captured.clear()
            with patch.dict(os.environ, {
                "CLOUD_API_KEY": "test-key",
                "CLOUD_MODEL": "test/model",
                "CLOUD_SAMPLING_MODE": "top_k",
            }, clear=True):
                create_agent_llm("orchestrator")
                self.assertNotIn("top_p", captured)
                self.assertEqual(captured["extra_body"], {"top_k": AGENT_PROFILES["orchestrator"]["top_k"]})

    def test_tool_harness_executes_one_validated_call(self):
        messages_package = types.ModuleType("langchain_core")
        messages_package.__path__ = []
        messages_module = types.ModuleType("langchain_core.messages")
        messages_module.HumanMessage = lambda content: ("human", content)
        messages_module.SystemMessage = lambda content: ("system", content)
        calls = [{"name": "approved_tool", "args": {"value": 7}}]
        llm = FakeLLM(calls)
        with patch.dict(sys.modules, {
            "langchain_core": messages_package,
            "langchain_core.messages": messages_module,
        }):
            result = run_tool_once(
                llm=llm,
                tool=FakeTool(),
                system_prompt="system",
                user_content="request",
                args_schema=ToolArgs,
            )
        self.assertEqual(result, {"value": 7})
        self.assertEqual(llm.expected_tool, ("approved_tool", "approved_tool"))

    def test_tool_harness_rejects_wrong_tool(self):
        messages_package = types.ModuleType("langchain_core")
        messages_package.__path__ = []
        messages_module = types.ModuleType("langchain_core.messages")
        messages_module.HumanMessage = lambda content: content
        messages_module.SystemMessage = lambda content: content
        with patch.dict(sys.modules, {
            "langchain_core": messages_package,
            "langchain_core.messages": messages_module,
        }):
            with self.assertRaises(AgentRuntimeError):
                run_tool_once(
                    llm=FakeLLM([{"name": "unapproved_tool", "args": {"value": 7}}]),
                    tool=FakeTool(),
                    system_prompt="system",
                    user_content="request",
                    args_schema=ToolArgs,
                )

    def test_tool_harness_requires_exactly_one_call(self):
        messages_package = types.ModuleType("langchain_core")
        messages_package.__path__ = []
        messages_module = types.ModuleType("langchain_core.messages")
        messages_module.HumanMessage = lambda content: content
        messages_module.SystemMessage = lambda content: content
        with patch.dict(sys.modules, {
            "langchain_core": messages_package,
            "langchain_core.messages": messages_module,
        }):
            with self.assertRaises(AgentRuntimeError):
                run_tool_once(
                    llm=FakeLLM([]),
                    tool=FakeTool(),
                    system_prompt="system",
                    user_content="request",
                    args_schema=ToolArgs,
                )


if __name__ == "__main__":
    unittest.main()
