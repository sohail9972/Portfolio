from fastapi import HTTPException, status
from supabase import Client, create_client

from app.config import settings


def mask_secret(secret: str) -> str:
    if not secret:
        return ""
    if len(secret) <= 10:
        return f"{secret[:2]}***"
    return f"{secret[:8]}...{secret[-4:]}"


def get_supabase_config_debug() -> dict[str, str | bool]:
    return {
        "supabase_url": settings.supabase_url,
        "supabase_key_present": bool(settings.supabase_key),
        "supabase_key_prefix": mask_secret(settings.supabase_key),
    }


def get_supabase() -> Client:
    if not settings.supabase_url or not settings.supabase_key:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Supabase credentials are not configured.",
        )
    try:
        return create_client(settings.supabase_url, settings.supabase_key)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Supabase configuration is invalid. Verify SUPABASE_URL and SUPABASE_KEY.",
        ) from exc
