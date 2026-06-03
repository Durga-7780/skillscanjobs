from datetime import datetime
from typing import Any

from pydantic import BaseModel, Field


class UserDocument(BaseModel):
    user_id: str
    email: str | None = None
    name: str | None = None
    created_at: datetime = Field(default_factory=datetime.utcnow)


class ResumeDocument(BaseModel):
    user_id: str | None = None
    file_name: str
    raw_text: str
    parsed_data: dict[str, Any]
    created_at: datetime = Field(default_factory=datetime.utcnow)


class JobDescriptionDocument(BaseModel):
    user_id: str | None = None
    raw_text: str
    parsed_data: dict[str, Any]
    created_at: datetime = Field(default_factory=datetime.utcnow)


class AnalysisResultDocument(BaseModel):
    user_id: str | None = None
    resume_id: str | None = None
    job_description_id: str | None = None
    result: dict[str, Any]
    created_at: datetime = Field(default_factory=datetime.utcnow)

