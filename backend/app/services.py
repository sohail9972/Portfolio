from typing import Any

from fastapi import HTTPException, status

from app.database import get_supabase


def insert_record(table: str, payload: dict[str, Any]) -> dict[str, Any]:
    try:
        client = get_supabase()
        response = client.table(table).insert(payload).execute()
        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Supabase insert returned no data for table '{table}'.",
            )
        return response.data[0]
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to insert record into '{table}'.",
        ) from exc


def list_records(table: str) -> list[dict[str, Any]]:
    try:
        client = get_supabase()
        response = client.table(table).select("*").order("created_at", desc=True).execute()
        return response.data or []
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch records from '{table}'.",
        ) from exc
