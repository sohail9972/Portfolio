from pydantic import BaseModel, EmailStr, Field


class ContactCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    company: str = Field(min_length=2, max_length=120)
    message: str = Field(min_length=10, max_length=2000)


class InterviewRequestCreate(BaseModel):
    recruiter_name: str = Field(min_length=2, max_length=120)
    recruiter_email: EmailStr
    company: str = Field(min_length=2, max_length=120)
    role: str = Field(min_length=2, max_length=120)
    preferred_date: str = Field(min_length=4, max_length=120)
    notes: str = Field(min_length=10, max_length=2000)


class RecruiterCommentCreate(BaseModel):
    recruiter_name: str = Field(min_length=2, max_length=120)
    company: str = Field(min_length=2, max_length=120)
    comment: str = Field(min_length=10, max_length=1200)


class MessageResponse(BaseModel):
    message: str


class AdminLoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6, max_length=200)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"

