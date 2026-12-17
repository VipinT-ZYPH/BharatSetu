from functools import lru_cache
from urllib.parse import urlsplit

from pydantic import Field, SecretStr, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    database_url: str = (
        "postgresql+asyncpg://postgres:postgres@localhost:5432/bharatsetu"
    )
    cors_origins: str = "http://localhost:3000"
    auto_create_schema: bool = True
    param2_api_key: SecretStr | None = None
    param2_api_url: str = "https://api-3cf4b59f.bharatgen.com/v1/embeddings"
    param2_api_timeout_seconds: float = Field(default=30.0, gt=0)

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @field_validator("param2_api_url")
    @classmethod
    def validate_param2_api_url(cls, value: str) -> str:
        parsed = urlsplit(value)
        if parsed.scheme not in {"http", "https"} or not parsed.netloc:
            raise ValueError("PARAM2_API_URL must be an absolute HTTP(S) URL.")
        return value

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
