from fastapi import APIRouter

from app.controllers.governance_controller import GovernanceController
from app.schemas.governance import GovernanceViewResponse


router = APIRouter(prefix="/governance")
controller = GovernanceController()


@router.get("/{role}/{view}", response_model=GovernanceViewResponse)
async def get_governance_view(role: str, view: str) -> GovernanceViewResponse:
    return await controller.get_view(role=role, view=view)
