from langchain_core.language_models import BaseChatModel

from prompts.meeting_summary import meeting_summary_prompt
from schemas import MeetingSummary


async def summarize_meeting(notes: str, llm: BaseChatModel) -> MeetingSummary:
    structured = llm.with_structured_output(MeetingSummary)
    chain = meeting_summary_prompt | structured
    return await chain.ainvoke({"notes": notes})
