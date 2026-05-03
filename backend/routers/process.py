import logging

from fastapi import APIRouter, Depends, HTTPException
from langchain_core.language_models import BaseChatModel

from config import settings
from dependencies import get_llm
from meeting_service import summarize_meeting
from schemas import MeetingSummary, ProcessRequest

logger = logging.getLogger(__name__)

router = APIRouter(tags=["process"])


@router.post("/process", response_model=MeetingSummary)
async def process_meeting_notes(
    body: ProcessRequest,
    llm: BaseChatModel = Depends(get_llm),
) -> MeetingSummary:
    notes = body.resolved_notes()
    if len(notes) > settings.max_notes_chars:
        raise HTTPException(
            status_code=422,
            detail=(
                f"Notes exceed maximum length of {settings.max_notes_chars} characters."
            ),
        )
    try:
        return await summarize_meeting(notes, llm)
    except Exception:
        logger.exception("LLM call failed while processing meeting notes")
        raise HTTPException(
            status_code=502,
            detail="Failed to process meeting notes. Please try again.",
        )
