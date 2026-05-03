from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict

_BACKEND_DIR = Path(__file__).resolve().parent


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=_BACKEND_DIR / ".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    llm_api_key: str = Field(min_length=1)
    llm_model: str = "gemini-2.5-flash"
    llm_timeout_seconds: float = 60.0
    max_notes_chars: int = 100_000


settings = Settings()
