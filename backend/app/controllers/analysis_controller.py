from fastapi import HTTPException, UploadFile, status

from app.schemas.analysis import (
    ATSRequest,
    ATSResponse,
    AnalyzeRequest,
    AnalyzeResponse,
    HistoryResponse,
    RecommendationsResponse,
    UploadResumeResponse,
    UploadsResponse,
)
from app.services.analysis_service import AnalysisService
from app.services.resume_store_service import ResumeStoreService


class AnalysisController:
    def __init__(self) -> None:
        self.analysis_service = AnalysisService()
        self.store_service = ResumeStoreService()

    async def upload_resume(self, file: UploadFile, user_id: str | None) -> UploadResumeResponse:
        try:
            return await self.store_service.upload_resume(file=file, user_id=user_id)
        except ValueError as exc:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc
        except Exception as exc:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"Upload failed: {exc}") from exc

    async def analyze(self, payload: AnalyzeRequest) -> AnalyzeResponse:
        if not payload.resume_text.strip():
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Resume text is required.")
        return await self.analysis_service.analyze_resume(payload)

    async def match(self, payload: AnalyzeRequest) -> AnalyzeResponse:
        if not payload.resume_text.strip():
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Resume text is required.")
        if not payload.jd_text.strip():
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Job description is required.")
        return await self.analysis_service.match_resume(payload)

    async def ats(self, payload: ATSRequest) -> ATSResponse:
        if not payload.resume_text.strip():
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Resume text is required.")
        return await self.analysis_service.ats_score(payload)

    async def recommendations(self, user_id: str | None, limit: int) -> RecommendationsResponse:
        return await self.analysis_service.get_recommendations(user_id=user_id, limit=limit)

    async def history(self, user_id: str | None, limit: int) -> HistoryResponse:
        return await self.analysis_service.get_history(user_id=user_id, limit=limit)

    async def uploads(self, limit: int) -> UploadsResponse:
        return await self.analysis_service.get_uploads(limit=limit)
