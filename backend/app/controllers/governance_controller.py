from app.schemas.governance import GovernanceViewResponse
from app.services.governance_service import GovernanceService


class GovernanceController:
    def __init__(self) -> None:
        self.governance_service = GovernanceService()

    async def get_view(self, role: str, view: str) -> GovernanceViewResponse:
        return await self.governance_service.get_view(role=role, view=view)
