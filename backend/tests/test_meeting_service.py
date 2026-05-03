from unittest.mock import MagicMock

import pytest
from langchain_core.language_models import BaseChatModel
from langchain_core.runnables import RunnableLambda

from meeting_service import summarize_meeting
from schemas import ActionItem, MeetingSummary


@pytest.fixture
def expected_summary() -> MeetingSummary:
    return MeetingSummary(
        summary="Team agreed on the rollout plan.",
        action_items=[ActionItem(text="Email stakeholders", owner="Jamie")],
        key_decisions=["Launch before end of quarter."],
    )


@pytest.fixture
def mock_llm(expected_summary: MeetingSummary) -> MagicMock:
    llm = MagicMock(spec=BaseChatModel)

    async def fake_structured(messages: object) -> MeetingSummary:
        return expected_summary

    llm.with_structured_output.return_value = RunnableLambda(fake_structured)
    return llm


async def test_summarize_meeting_returns_structured_output_from_mock(
    mock_llm: MagicMock,
    expected_summary: MeetingSummary,
) -> None:
    result = await summarize_meeting("Standup notes: ship Q4.", mock_llm)

    assert result == expected_summary
    mock_llm.with_structured_output.assert_called_once()
    assert mock_llm.with_structured_output.call_args.args[0] is MeetingSummary
