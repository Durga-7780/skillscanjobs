from fastapi import HTTPException, status

from app.schemas.governance import GovernanceViewResponse


class GovernanceService:
    def __init__(self) -> None:
        self._views: dict[tuple[str, str], GovernanceViewResponse] = {
            ("admin", "network"): GovernanceViewResponse(
                role="admin",
                view="network",
                breadcrumb="Admin / IP Configuration",
                title="IP configuration",
                description="Allow, block, and review network sources for administrative access, document ingestion, and operator sessions.",
                section_title="Network source rules",
                section_description="Maintain allowlists and blocklists for trusted office ranges, partner tunnels, and remote admin endpoints.",
                summary="3 active rules across governance scope",
                action_label="Create IP",
                records=[
                    {
                        "id": "hq-gateway",
                        "title": "HQ Gateway",
                        "subtitle": "10.20.0.0/24",
                        "owner": "Infrastructure",
                        "status": "Allowed",
                    },
                    {
                        "id": "vendor-tunnel",
                        "title": "Vendor Tunnel",
                        "subtitle": "172.16.44.12",
                        "owner": "External Ops",
                        "status": "Review",
                    },
                    {
                        "id": "retired-edge-node",
                        "title": "Retired Edge Node",
                        "subtitle": "192.168.8.0/24",
                        "owner": "Security",
                        "status": "Blocked",
                    },
                ],
            ),
            ("admin", "activity-logs"): GovernanceViewResponse(
                role="admin",
                view="activity-logs",
                breadcrumb="Admin / Audit Logs",
                title="Platform activity logs",
                description="Login-adjacent actions, document events, and user-driven activity are centralized here for executive and administrative review.",
                section_title="Recent audit events",
                section_description="Review changes affecting authentication, access policy, and document handling across the admin workspace.",
                summary="Streaming latest 24-hour activity",
                records=[
                    {
                        "id": "admin-sign-in",
                        "title": "Admin sign-in",
                        "description": "Portal access approved from HQ Gateway.",
                        "owner": "Admin User",
                        "timestamp": "2 minutes ago",
                    },
                    {
                        "id": "policy-update",
                        "title": "Policy update",
                        "description": "Remote contractor range moved to review state.",
                        "owner": "Security Team",
                        "timestamp": "18 minutes ago",
                    },
                    {
                        "id": "document-export",
                        "title": "Document export",
                        "description": "Quarterly audit summary exported as PDF.",
                        "owner": "Compliance Lead",
                        "timestamp": "42 minutes ago",
                    },
                ],
            ),
            ("ceo", "overview"): GovernanceViewResponse(
                role="ceo",
                view="overview",
                breadcrumb="CEO / Executive Overview",
                title="Executive overview",
                description="Consolidated operational, governance, and document intelligence signals for executive decision-making.",
                summary="Live enterprise snapshot",
                action_label="Export Brief",
                records=[
                    {
                        "id": "doc-throughput",
                        "title": "98.4%",
                        "subtitle": "Document processing SLA",
                        "description": "All plants stayed within the document intelligence processing target during the last 7 days.",
                        "owner": "Operations",
                    },
                    {
                        "id": "policy-drift",
                        "title": "4",
                        "subtitle": "Open governance exceptions",
                        "description": "Four cross-plant policy deviations remain open and are awaiting executive confirmation.",
                        "owner": "Risk",
                    },
                    {
                        "id": "board-alerts",
                        "title": "1",
                        "subtitle": "Board-relevant alert",
                        "description": "One external-access posture change crossed the board notification threshold this morning.",
                        "owner": "Security",
                    },
                ],
            ),
            ("ceo", "network"): GovernanceViewResponse(
                role="ceo",
                view="network",
                breadcrumb="CEO / Network Posture",
                title="Network posture",
                description="Executive visibility into network trust boundaries, critical risk states, and external access exposure.",
                section_title="Enterprise network posture",
                section_description="Summarized view of the most important network segments requiring executive attention.",
                summary="2 elevated items, 1 under remediation",
                action_label="View Risk Pack",
                records=[
                    {
                        "id": "external-admin-surface",
                        "title": "External admin surface",
                        "subtitle": "Third-party tunnel ingress remains enabled for one vendor enclave.",
                        "owner": "Security",
                        "status": "Elevated",
                    },
                    {
                        "id": "plant-2-gateway",
                        "title": "Plant 2 gateway refresh",
                        "subtitle": "Legacy allowlist migrated to segmented access policy.",
                        "owner": "Infrastructure",
                        "status": "Remediating",
                    },
                    {
                        "id": "boardroom-network",
                        "title": "Boardroom network path",
                        "subtitle": "Executive collaboration segment validated against current trust policy.",
                        "owner": "Enterprise IT",
                        "status": "Healthy",
                    },
                ],
            ),
            ("ceo", "activity-logs"): GovernanceViewResponse(
                role="ceo",
                view="activity-logs",
                breadcrumb="CEO / Activity Logs",
                title="Executive activity logs",
                description="Board-level events, major policy changes, and sensitive document actions surfaced in one executive timeline.",
                section_title="Executive event stream",
                section_description="Trace the decisions and sensitive actions most likely to matter during executive and board review.",
                summary="Latest strategic activity",
                records=[
                    {
                        "id": "board-pack-published",
                        "title": "Board pack published",
                        "description": "Q2 governance board pack distributed to executive reviewers and audit stakeholders.",
                        "owner": "Chief of Staff",
                        "timestamp": "11 minutes ago",
                    },
                    {
                        "id": "external-risk-threshold",
                        "title": "External risk threshold raised",
                        "description": "Security escalated one supplier tunnel to executive watch status after anomaly review.",
                        "owner": "CISO",
                        "timestamp": "34 minutes ago",
                    },
                    {
                        "id": "policy-signoff",
                        "title": "Policy sign-off completed",
                        "description": "CEO-approved retention controls rolled into the enterprise governance baseline.",
                        "owner": "Governance Office",
                        "timestamp": "1 hour ago",
                    },
                ],
            ),
        }

    async def get_view(self, role: str, view: str) -> GovernanceViewResponse:
        governance_view = self._views.get((role.lower(), view.lower()))
        if governance_view is None:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Governance view not found.")
        return governance_view
