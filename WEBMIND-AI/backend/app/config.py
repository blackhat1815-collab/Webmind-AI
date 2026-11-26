from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import field_validator

class Settings(BaseSettings):
    app_name: str = "WEBMIND AI"
    secret_key: str = "CHANGE_ME_TO_A_RANDOM_64_CHAR_SECRET"
    database_url: str = "sqlite:///./webmind.db"
    frontend_origin: str = "http://localhost:5173"
    openai_api_key: str = ""
    openai_model: str = "gpt-4o-mini"
    openai_base_url: str = ""
    tavily_api_key: str = ""
    request_timeout_seconds: int = 35
    max_search_results: int = 6
    model_config = SettingsConfigDict(env_file=".env", extra="ignore", case_sensitive=False)

settings = Settings()
