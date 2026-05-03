from pydantic import BaseModel, Field, model_validator


class ProcessRequest(BaseModel):
    notes: str | None = Field(
        default=None,
        description="Raw meeting notes (preferred if both fields are sent).",
    )
    text: str | None = Field(
        default=None,
        description="Alias for notes; use when the client sends `text` instead.",
    )

    @model_validator(mode="after")
    def require_non_empty_content(self) -> "ProcessRequest":
        if not self.resolved_notes():
            raise ValueError('Provide non-empty "notes" or "text".')
        return self

    def resolved_notes(self) -> str:
        n = (self.notes or "").strip()
        if n:
            return n
        return (self.text or "").strip()
