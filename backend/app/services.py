from typing import Any

from app.database import get_supabase


def insert_record(table: str, payload: dict[str, Any]) -> dict[str, Any]:
    client = get_supabase()
    response = client.table(table).insert(payload).execute()
    return response.data[0]


def list_records(table: str) -> list[dict[str, Any]]:
    client = get_supabase()
    response = client.table(table).select("*").order("created_at", desc=True).execute()
    return response.data

