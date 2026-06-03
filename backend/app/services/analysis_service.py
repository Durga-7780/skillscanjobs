from datetime import datetime

from pymongo.errors import PyMongoError

from app.db.mongodb import get_database
from app.models.documents import AnalysisResultDocument, JobDescriptionDocument
from app.schemas.analysis import (
    ATSRequest,
    ATSResponse,
    AnalyzeRequest,
    AnalyzeResponse,
    HistoryItem,
    HistoryResponse,
    RecommendationSummary,
    RecommendationsResponse,
    UploadedDocumentItem,
    UploadsResponse,
)
from app.services.resume_intelligence import ResumeIntelligenceService


class AnalysisService:
    def __init__(self) -> None:
        self.engine = ResumeIntelligenceService()

    async def analyze_resume(self, payload: AnalyzeRequest) -> AnalyzeResponse:
        result = await self.engine.analyze(payload.resume_text, payload.jd_text)
        await self._persist_result(payload=payload, result=result, persist_jd=bool(payload.jd_text))
        return result

    async def match_resume(self, payload: AnalyzeRequest) -> AnalyzeResponse:
        result = await self.engine.analyze(payload.resume_text, payload.jd_text)
        await self._persist_result(payload=payload, result=result, persist_jd=True)
        return result

    async def ats_score(self, payload: ATSRequest) -> ATSResponse:
        # Reuse the main analysis pipeline so Gemini can contribute when configured.
        result = await self.engine.analyze(payload.resume_text, payload.jd_text or "")
        return ATSResponse(**result.ats_analysis.model_dump())

    async def get_recommendations(self, user_id: str | None, limit: int) -> RecommendationsResponse:
        try:
            database = get_database()
            query = {"user_id": user_id} if user_id else {}
            cursor = database["analysis_results"].find(query).sort("created_at", -1).limit(limit)
            documents = await cursor.to_list(length=limit)
        except PyMongoError:
            documents = []

        latest_roles: list[str] = []
        latest_companies: list[str] = []
        latest_skill_gaps: list[str] = []
        for document in documents:
            result = document.get("result", {})
            latest_roles.extend(
                role.get("role", "")
                for role in result.get("role_predictions", {}).get("recommended_roles", [])
                if role.get("role")
            )
            latest_companies.extend(
                company.get("name", "")
                for company in result.get("company_suggestions", {}).get("companies", [])
                if company.get("name")
            )
            latest_skill_gaps.extend(result.get("career_insights", {}).get("skill_gaps", []))

        return RecommendationsResponse(
            user_id=user_id,
            recommendations=RecommendationSummary(
                latest_roles=list(dict.fromkeys(latest_roles))[:6],
                latest_companies=list(dict.fromkeys(latest_companies))[:8],
                latest_skill_gaps=list(dict.fromkeys(latest_skill_gaps))[:8],
                history_count=len(documents),
            ),
        )

    async def get_history(self, user_id: str | None, limit: int) -> HistoryResponse:
        try:
            database = get_database()
            query = {"user_id": user_id} if user_id else {}
            cursor = database["analysis_results"].find(query).sort("created_at", -1).limit(limit)
            documents = await cursor.to_list(length=limit)
        except PyMongoError:
            documents = []
        items = []
        for document in documents:
            result = document.get("result", {})
            top_roles = result.get("role_predictions", {}).get("recommended_roles", [])
            top_role = top_roles[0].get("role", "") if top_roles else ""
            items.append(
                HistoryItem(
                    id=str(document.get("_id")),
                    created_at=document.get("created_at", datetime.utcnow()),
                    match_percentage=result.get("match_analysis", {}).get("match_percentage", 0),
                    ats_score=result.get("ats_analysis", {}).get("ats_score", 0),
                    top_role=top_role,
                    candidate_name=result.get("resume_data", {}).get("name", ""),
                )
            )
        return HistoryResponse(user_id=user_id, items=items)

    async def get_uploads(self, limit: int) -> UploadsResponse:
        try:
            database = get_database()
            cursor = database["resumes"].find({}).sort("created_at", -1).limit(limit)
            documents = await cursor.to_list(length=limit)
        except PyMongoError:
            documents = []

        items = [
            UploadedDocumentItem(
                id=str(document.get("_id")),
                file_name=document.get("file_name", "resume"),
                candidate_name=document.get("parsed_data", {}).get("name", ""),
                uploaded_at=document.get("created_at", datetime.utcnow()),
            )
            for document in documents
        ]
        return UploadsResponse(items=items)

    async def _persist_result(self, payload: AnalyzeRequest, result: AnalyzeResponse, persist_jd: bool) -> None:
        try:
            database = get_database()

            job_description_id: str | None = None
            if persist_jd and payload.jd_text.strip():
                jd_document = JobDescriptionDocument(
                    user_id=payload.user_id,
                    raw_text=payload.jd_text,
                    parsed_data=result.jd_data.model_dump(),
                )
                jd_insert = await database["job_descriptions"].insert_one(jd_document.model_dump())
                job_description_id = str(jd_insert.inserted_id)

            analysis_document = AnalysisResultDocument(
                user_id=payload.user_id,
                resume_id=payload.resume_id,
                job_description_id=job_description_id,
                result=result.model_dump(),
            )
            await database["analysis_results"].insert_one(analysis_document.model_dump())
        except PyMongoError:
            return None
