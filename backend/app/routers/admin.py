from fastapi import APIRouter, Depends, HTTPException, status

from app.auth import create_access_token, verify_admin_credentials
from app.database import get_supabase_config_debug
from app.deps import require_admin
from app.schemas import AdminLoginRequest, TokenResponse
from app.services import list_records

router = APIRouter(prefix="/api/v1/admin", tags=["admin"])


@router.post("/login", response_model=TokenResponse)
def admin_login(payload: AdminLoginRequest) -> TokenResponse:
    if not verify_admin_credentials(payload.email, payload.password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid admin credentials")
    token = create_access_token(payload.email)
    return TokenResponse(access_token=token)


@router.get("/dashboard")
def admin_dashboard(_: str = Depends(require_admin)) -> dict:
    return {
        "contacts": list_records("contact_messages"),
        "interviews": list_records("interview_requests"),
        "comments": list_records("recruiter_comments"),
    }


@router.get("/debug/supabase")
def admin_supabase_debug(_: str = Depends(require_admin)) -> dict:
    return get_supabase_config_debug()
