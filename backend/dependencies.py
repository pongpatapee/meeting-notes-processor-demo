from langchain_google_genai import ChatGoogleGenerativeAI

from config import settings


def get_llm() -> ChatGoogleGenerativeAI:
    return ChatGoogleGenerativeAI(
        model=settings.llm_model,
        api_key=settings.llm_api_key,
        request_timeout=settings.llm_timeout_seconds,
        max_retries=2,
    )
