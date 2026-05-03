from langchain_core.prompts import ChatPromptTemplate

_SYSTEM = """You turn raw meeting notes into structured output.

- summary: 2–3 sentences of prose only (no bullets). Stay faithful to the notes; do not invent content.
- action_items: Imperative tasks. Set owner when a person or role is named or clearly responsible; otherwise null.
- key_decisions: Only explicit or strongly implied decisions—not every topic discussed.

If notes are thin, keep lists short; do not guess."""

meeting_summary_prompt = ChatPromptTemplate.from_messages(
    [
        ("system", _SYSTEM),
        ("human", "Raw meeting notes:\n\n{notes}"),
    ]
)
