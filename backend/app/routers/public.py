from fastapi import APIRouter

from app.schemas import (
    ContactCreate,
    InterviewRequestCreate,
    MessageResponse,
    RecruiterCommentCreate,
)
from app.services import insert_record

router = APIRouter(prefix="/api/v1/public", tags=["public"])


@router.get("/health", response_model=MessageResponse)
def health_check() -> MessageResponse:
    return MessageResponse(message="API is healthy")


@router.post("/contact", response_model=MessageResponse)
def create_contact(payload: ContactCreate) -> MessageResponse:
    insert_record("contact_messages", payload.model_dump())
    return MessageResponse(message="Recruiter message submitted successfully.")


@router.post("/interview-request", response_model=MessageResponse)
def create_interview_request(payload: InterviewRequestCreate) -> MessageResponse:
    insert_record("interview_requests", payload.model_dump())
    return MessageResponse(message="Interview request submitted successfully.")


@router.post("/comments", response_model=MessageResponse)
def create_comment(payload: RecruiterCommentCreate) -> MessageResponse:
    insert_record("recruiter_comments", payload.model_dump())
    return MessageResponse(message="Recruiter comment received successfully.")

