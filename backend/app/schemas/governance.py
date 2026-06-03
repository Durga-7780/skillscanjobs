from pydantic import BaseModel, Field


class GovernanceRecord(BaseModel):
    id: str
    title: str
    subtitle: str = ""
    description: str = ""
    owner: str = ""
    status: str = ""
    timestamp: str = ""


class GovernanceViewResponse(BaseModel):
    role: str
    view: str
    breadcrumb: str
    title: str
    description: str
    section_title: str = ""
    section_description: str = ""
    summary: str = ""
    action_label: str = ""
    records: list[GovernanceRecord] = Field(default_factory=list)
