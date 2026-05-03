from pydantic import BaseModel, Field


class ActionItem(BaseModel):
    text: str = Field(description="Short imperative description of the action.")
    owner: str | None = Field(
        default=None,
        description="Owner if mentioned or clearly implied in the notes.",
    )


class MeetingSummary(BaseModel):
    summary: str = Field(description="2–3 sentence prose summary of the meeting.")
    action_items: list[ActionItem] = Field(
        description="Follow-up tasks; owner may be null when unknown.",
    )
    key_decisions: list[str] = Field(
        description="Decisions explicitly stated or strongly implied in the notes.",
    )
