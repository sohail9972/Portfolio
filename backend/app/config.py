from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Recruiter Portfolio API"
    environment: str = "development"
    frontend_url: str = "http://localhost:3000"
    supabase_url: str = ""
    supabase_key: str = ""
    supabase_jwt_secret: str = "change-me"
    admin_email: str = "admin@example.com"
    admin_password: str = "admin123"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", case_sensitive=False)


settings = Settings()

