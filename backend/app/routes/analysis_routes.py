from fastapi import APIRouter, File, Query, UploadFile

from app.controllers.analysis_controller import AnalysisController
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


router = APIRouter()
controller = AnalysisController()


@router.post("/upload-resume", response_model=UploadResumeResponse)
async def upload_resume(user_id: str | None = Query(default=None), file: UploadFile = File(...)) -> UploadResumeResponse:
    return await controller.upload_resume(file=file, user_id=user_id)


@router.post("/analyze", response_model=AnalyzeResponse)
async def analyze_resume(payload: AnalyzeRequest) -> AnalyzeResponse:
    return await controller.analyze(payload)


@router.post("/match", response_model=AnalyzeResponse)
async def match_resume(payload: AnalyzeRequest) -> AnalyzeResponse:
    return await controller.match(payload)


@router.post("/ats", response_model=ATSResponse)
async def ats_score(payload: ATSRequest) -> ATSResponse:
    return await controller.ats(payload)


@router.get("/recommendations", response_model=RecommendationsResponse)
async def get_recommendations(
    user_id: str | None = Query(default=None),
    limit: int = Query(default=5, ge=1, le=20),
) -> RecommendationsResponse:
    return await controller.recommendations(user_id=user_id, limit=limit)


@router.get("/history", response_model=HistoryResponse)
async def get_history(
    user_id: str | None = Query(default=None),
    limit: int = Query(default=10, ge=1, le=50),
) -> HistoryResponse:
    return await controller.history(user_id=user_id, limit=limit)


@router.get("/uploads", response_model=UploadsResponse)
async def get_uploads(limit: int = Query(default=20, ge=1, le=100)) -> UploadsResponse:
    return await controller.uploads(limit=limit)
