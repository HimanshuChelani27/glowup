from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str = "GlowUp API"
    DATABASE_URL: str = "sqlite:///./glowup.db"
    SECRET_KEY: str = "glowup-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days


settings = Settings()
