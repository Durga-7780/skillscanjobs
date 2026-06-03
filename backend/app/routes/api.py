from fastapi import APIRouter

from app.routes.analysis_routes import router as analysis_router
from app.routes.governance_routes import router as governance_router


api_router = APIRouter(prefix="/api")
api_router.include_router(analysis_router, tags=["resume-intelligence"])
api_router.include_router(governance_router, tags=["governance"])
