from datetime import datetime
from typing import Any

from pydantic import BaseModel, Field


class ExperienceItem(BaseModel):
    role: str = ""
    company: str = ""
    duration: str = ""
    highlights: list[str] = Field(default_factory=list)


class EducationItem(BaseModel):
    degree: str = ""
    institution: str = ""
    duration: str = ""


class ProjectItem(BaseModel):
    name: str = ""
    description: str = ""
    technologies: list[str] = Field(default_factory=list)


class ResumeData(BaseModel):
    name: str = ""
    skills: dict[str, list[str]] = Field(default_factory=dict)
    experience: list[ExperienceItem] = Field(default_factory=list)
    education: list[EducationItem] = Field(default_factory=list)
    projects: list[ProjectItem] = Field(default_factory=list)
    certifications: list[str] = Field(default_factory=list)
    soft_skills: list[str] = Field(default_factory=list)
    raw_text: str = ""


class JDData(BaseModel):
    required_skills: list[str] = Field(default_factory=list)
    preferred_skills: list[str] = Field(default_factory=list)
    experience_level: str = ""
    role_type: str = ""
    keywords: list[str] = Field(default_factory=list)
    raw_text: str = ""


class MatchAnalysis(BaseModel):
    match_percentage: int = 0
    matched_skills: list[str] = Field(default_factory=list)
    missing_skills: list[str] = Field(default_factory=list)
    keyword_match_score: int = 0
    experience_match: int = 0
    overall_summary: str = ""


class ATSAnalysis(BaseModel):
    ats_score: int = 0
    issues: list[str] = Field(default_factory=list)
    improvements: list[str] = Field(default_factory=list)
    keyword_suggestions: list[str] = Field(default_factory=list)


class ImprovementSuggestions(BaseModel):
    bullet_rewrites: list[str] = Field(default_factory=list)
    missing_keywords: list[str] = Field(default_factory=list)
    better_phrasing: list[str] = Field(default_factory=list)
    resume_rewrite: str = ""


class RolePredictionItem(BaseModel):
    role: str
    confidence: int


class RolePredictions(BaseModel):
    recommended_roles: list[RolePredictionItem] = Field(default_factory=list)


class JobRecommendations(BaseModel):
    high_match: list[str] = Field(default_factory=list)
    medium_match: list[str] = Field(default_factory=list)
    low_match: list[str] = Field(default_factory=list)


class CompanySuggestionItem(BaseModel):
    name: str
    role_fit: str
    reason: str


class CompanySuggestions(BaseModel):
    companies: list[CompanySuggestionItem] = Field(default_factory=list)


class CareerInsights(BaseModel):
    skill_gaps: list[str] = Field(default_factory=list)
    career_path_suggestions: list[str] = Field(default_factory=list)
    learning_roadmap: list[str] = Field(default_factory=list)
    trending_skills: list[str] = Field(default_factory=list)
    certifications: list[str] = Field(default_factory=list)


class AnalyzeResponse(BaseModel):
    resume_data: ResumeData = Field(default_factory=ResumeData)
    jd_data: JDData = Field(default_factory=JDData)
    match_analysis: MatchAnalysis = Field(default_factory=MatchAnalysis)
    ats_analysis: ATSAnalysis = Field(default_factory=ATSAnalysis)
    improvement_suggestions: ImprovementSuggestions = Field(default_factory=ImprovementSuggestions)
    role_predictions: RolePredictions = Field(default_factory=RolePredictions)
    job_recommendations: JobRecommendations = Field(default_factory=JobRecommendations)
    company_suggestions: CompanySuggestions = Field(default_factory=CompanySuggestions)
    career_insights: CareerInsights = Field(default_factory=CareerInsights)


class AnalyzeRequest(BaseModel):
    resume_text: str
    jd_text: str = ""
    user_id: str | None = None
    resume_id: str | None = None


class ATSRequest(BaseModel):
    resume_text: str
    jd_text: str = ""


class ATSResponse(BaseModel):
    ats_score: int = 0
    issues: list[str] = Field(default_factory=list)
    improvements: list[str] = Field(default_factory=list)
    keyword_suggestions: list[str] = Field(default_factory=list)


class UploadResumeResponse(BaseModel):
    message: str
    file_name: str
    extracted_text: str
    parsed_preview: ResumeData
    record_id: str | None = None


class UploadedDocumentItem(BaseModel):
    id: str
    file_name: str
    candidate_name: str = ""
    uploaded_at: datetime


class UploadsResponse(BaseModel):
    items: list[UploadedDocumentItem] = Field(default_factory=list)


class RecommendationSummary(BaseModel):
    latest_roles: list[str] = Field(default_factory=list)
    latest_companies: list[str] = Field(default_factory=list)
    latest_skill_gaps: list[str] = Field(default_factory=list)
    history_count: int = 0


class RecommendationsResponse(BaseModel):
    user_id: str | None = None
    recommendations: RecommendationSummary = Field(default_factory=RecommendationSummary)


class HistoryItem(BaseModel):
    id: str
    created_at: datetime
    match_percentage: int = 0
    ats_score: int = 0
    top_role: str = ""
    candidate_name: str = ""


class HistoryResponse(BaseModel):
    user_id: str | None = None
    items: list[HistoryItem] = Field(default_factory=list)


class CollectionSchemaDefinition(BaseModel):
    name: str
    validator: dict[str, Any]
