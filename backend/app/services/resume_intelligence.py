import re
from collections import Counter

from app.schemas.analysis import (
    ATSAnalysis,
    AnalyzeResponse,
    CareerInsights,
    CompanySuggestionItem,
    CompanySuggestions,
    EducationItem,
    ExperienceItem,
    ImprovementSuggestions,
    JDData,
    JobRecommendations,
    MatchAnalysis,
    ProjectItem,
    ResumeData,
    RolePredictionItem,
    RolePredictions,
)
from app.services.gemini_client import GeminiClient
from app.utils.prompt_builder import build_analysis_prompt


SKILL_TAXONOMY = {
    "Programming": ["python", "java", "javascript", "typescript", "c++", "sql", "go"],
    "Frontend": ["react", "tailwind", "html", "css", "next.js", "redux"],
    "Backend": ["fastapi", "node.js", "express", "django", "flask", "rest api"],
    "Data": ["pandas", "numpy", "power bi", "excel", "machine learning", "data analysis"],
    "Cloud": ["aws", "azure", "gcp", "docker", "kubernetes", "terraform"],
    "Databases": ["mongodb", "postgresql", "mysql", "redis"],
}

SOFT_SKILLS = [
    "communication",
    "leadership",
    "collaboration",
    "problem solving",
    "stakeholder management",
    "mentoring",
    "ownership",
]

ACTION_VERBS = {
    "built",
    "delivered",
    "launched",
    "optimized",
    "improved",
    "designed",
    "implemented",
    "led",
    "scaled",
}

ROLE_LIBRARY = {
    "AI Engineer": {"python", "machine learning", "fastapi", "llm", "nlp"},
    "Full Stack Developer": {"react", "javascript", "typescript", "node.js", "mongodb"},
    "Backend Engineer": {"python", "fastapi", "sql", "mongodb", "rest api"},
    "Data Analyst": {"sql", "excel", "power bi", "python", "data analysis"},
    "Cloud Engineer": {"aws", "docker", "kubernetes", "terraform", "python"},
}

COMPANY_LIBRARY = {
    "AI Engineer": [
        ("Google", "AI Engineer", "Strong fit for LLM, Python, and scalable AI platform work."),
        ("Microsoft", "Applied AI Engineer", "Matches cloud-native AI product teams and enterprise delivery."),
        ("Cohere", "LLM Platform Engineer", "Good fit for generative AI, APIs, and model orchestration."),
    ],
    "Full Stack Developer": [
        ("Atlassian", "Full Stack Engineer", "Values strong React plus backend API development."),
        ("Razorpay", "Software Development Engineer", "Good fit for product-focused web engineering."),
        ("Zoho", "Web Application Developer", "Strong fit for pragmatic SaaS product builders."),
    ],
    "Backend Engineer": [
        ("Amazon", "Backend Engineer", "Matches distributed APIs, cloud services, and platform ownership."),
        ("Swiggy", "Software Engineer", "Strong fit for Python services and high-scale backend systems."),
        ("Freshworks", "Platform Engineer", "Good fit for SaaS backend engineering and integrations."),
    ],
    "Data Analyst": [
        ("Accenture", "Data Analyst", "Good fit for reporting, dashboarding, and business analysis."),
        ("Deloitte", "Analytics Consultant", "Matches structured analysis and stakeholder-facing delivery."),
        ("Meesho", "Business Analyst", "Strong fit for operational analytics and KPI ownership."),
    ],
    "Cloud Engineer": [
        ("Infosys", "Cloud Engineer", "Good fit for cloud migration and DevOps-heavy delivery."),
        ("TCS", "DevOps Engineer", "Matches enterprise cloud infrastructure and automation needs."),
        ("IBM", "Cloud Platform Engineer", "Strong fit for infrastructure engineering and hybrid cloud."),
    ],
}


class ResumeIntelligenceService:
    def __init__(self) -> None:
        self.gemini = GeminiClient()

    async def analyze(self, resume_text: str, jd_text: str = "") -> AnalyzeResponse:
        resume_data = self.parse_resume(resume_text)
        jd_data = self.parse_jd(jd_text) if jd_text else JDData(raw_text="")

        gemini_response = await self._try_gemini(resume_text, jd_text)
        if gemini_response:
            return AnalyzeResponse.model_validate(gemini_response)

        match = self.match_resume_to_jd(resume_data, jd_data)
        ats = self.ats_analysis(resume_text, jd_data)
        improvements = self.build_improvements(resume_data, jd_data, ats)
        roles = self.predict_roles(resume_data)
        jobs = self.recommend_jobs(roles)
        companies = self.suggest_companies(roles)
        insights = self.career_insights(resume_data, jd_data, roles)

        return AnalyzeResponse(
            resume_data=resume_data,
            jd_data=jd_data,
            match_analysis=match,
            ats_analysis=ats,
            improvement_suggestions=improvements,
            role_predictions=roles,
            job_recommendations=jobs,
            company_suggestions=companies,
            career_insights=insights,
        )

    async def _try_gemini(self, resume_text: str, jd_text: str) -> dict | None:
        prompt = build_analysis_prompt(resume_text=resume_text, jd_text=jd_text)
        return await self.gemini.generate_json(prompt)

    def parse_resume(self, resume_text: str) -> ResumeData:
        lines = [line.strip() for line in resume_text.splitlines() if line.strip()]
        name = lines[0] if lines else ""
        normalized_text = resume_text.lower()

        skill_buckets: dict[str, list[str]] = {}
        for category, skills in SKILL_TAXONOMY.items():
            matches = sorted({skill for skill in skills if skill in normalized_text})
            if matches:
                skill_buckets[category] = matches

        soft_skills = sorted({skill for skill in SOFT_SKILLS if skill in normalized_text})
        experience = self._extract_experience(lines)
        education = self._extract_education(lines)
        projects = self._extract_projects(lines, normalized_text)
        certifications = self._extract_certifications(lines)

        return ResumeData(
            name=name,
            skills=skill_buckets,
            experience=experience,
            education=education,
            projects=projects,
            certifications=certifications,
            soft_skills=soft_skills,
            raw_text=resume_text,
        )

    def parse_jd(self, jd_text: str) -> JDData:
        lowered = jd_text.lower()
        all_skills = [skill for values in SKILL_TAXONOMY.values() for skill in values]
        found_skills = sorted({skill for skill in all_skills if skill in lowered})
        required = [skill for skill in found_skills if re.search(rf"(required|must have|need).{{0,40}}{re.escape(skill)}", lowered)]
        preferred = sorted(set(found_skills) - set(required))
        exp_match = re.search(r"(\d+\+?\s*(?:to\s*\d+\+?)?\s*years?)", lowered)
        role_type = self._extract_role_type(lowered)
        keywords = self._extract_keywords(jd_text)
        return JDData(
            required_skills=required or found_skills[: min(6, len(found_skills))],
            preferred_skills=preferred,
            experience_level=exp_match.group(1) if exp_match else "",
            role_type=role_type,
            keywords=keywords,
            raw_text=jd_text,
        )

    def match_resume_to_jd(self, resume_data: ResumeData, jd_data: JDData) -> MatchAnalysis:
        resume_skills = {skill for skills in resume_data.skills.values() for skill in skills}
        jd_required = set(jd_data.required_skills)
        jd_keywords = set(jd_data.keywords)

        matched_skills = sorted(resume_skills & jd_required)
        missing_skills = sorted(jd_required - resume_skills)

        skill_score = self._ratio_score(len(matched_skills), len(jd_required), 40)
        keyword_overlap = len(set(self._extract_keywords(resume_data.raw_text)) & jd_keywords)
        keyword_score = self._ratio_score(keyword_overlap, len(jd_keywords), 25)
        experience_score = min(20, len(resume_data.experience) * 7)
        role_score = self._role_similarity_score(resume_data, jd_data)

        total = min(100, round(skill_score + keyword_score + experience_score + role_score))
        summary = self._build_match_summary(total, matched_skills, missing_skills)

        return MatchAnalysis(
            match_percentage=total,
            matched_skills=matched_skills,
            missing_skills=missing_skills,
            keyword_match_score=round(keyword_score * 4),
            experience_match=round(experience_score * 5),
            overall_summary=summary,
        )

    def ats_analysis(self, resume_text: str, jd_data: JDData) -> ATSAnalysis:
        issues: list[str] = []
        improvements: list[str] = []
        lowered = resume_text.lower()
        lines = [line.strip() for line in resume_text.splitlines() if line.strip()]
        words = re.findall(r"\b[a-zA-Z][a-zA-Z+#.-]*\b", lowered)
        word_count = len(words)
        section_hits = [section for section in ["summary", "experience", "education", "skills", "projects", "certifications"] if section in lowered]
        action_verb_count = sum(1 for word in words if word in ACTION_VERBS)
        quantified_bullets = len(re.findall(r"\d+%|\d+\+|\$\d+|\d+x|\d+\s*(?:users|clients|projects|days|months|years)", resume_text, re.IGNORECASE))

        if len(lines) < 12 or word_count < 180:
            issues.append("Resume looks too short and may undersell your experience.")
            improvements.append("Expand experience, projects, and impact bullets to improve ATS coverage.")
        if len(section_hits) < 4:
            issues.append("Core section headings are unclear or missing.")
            improvements.append("Add explicit sections for Skills, Experience, Projects, and Education.")
        if action_verb_count < 4:
            issues.append("Bullet points use too few action verbs.")
            improvements.append("Start bullets with verbs like Built, Led, Optimized, and Delivered.")
        if quantified_bullets < 2:
            issues.append("Achievements are not quantified enough.")
            improvements.append("Add metrics such as percentages, revenue impact, time saved, or scale handled.")

        keyword_pool = [keyword.lower() for keyword in jd_data.required_skills + jd_data.preferred_skills + jd_data.keywords]
        keyword_hits = sum(1 for keyword in set(keyword_pool) if keyword and keyword in lowered)
        keyword_total = len(set(keyword_pool))
        keyword_density_score = 18 if keyword_total == 0 else min(18, round((keyword_hits / keyword_total) * 18))
        structure_score = min(24, len(section_hits) * 4)
        action_score = min(18, action_verb_count * 3)
        metrics_score = min(16, quantified_bullets * 4)
        readability_score = 14 if 180 <= word_count <= 900 else 8
        score = min(96, keyword_density_score + structure_score + action_score + metrics_score + readability_score)
        score = max(38, score)

        keyword_suggestions = sorted(set(keyword_pool) - {word.lower() for word in words})
        if keyword_total and keyword_hits / max(keyword_total, 1) < 0.45:
            issues.append("JD keyword coverage is currently too low for strong ATS matching.")
            improvements.append("Mirror more of the target JD language across the summary, skills, and experience sections.")

        return ATSAnalysis(
            ats_score=score,
            issues=issues,
            improvements=improvements,
            keyword_suggestions=keyword_suggestions[:10],
        )

    def build_improvements(self, resume_data: ResumeData, jd_data: JDData, ats: ATSAnalysis) -> ImprovementSuggestions:
        role_hint = jd_data.role_type or "target role"
        rewrites = [
            f"Rewrite one core bullet as: Built and delivered business-ready features for {role_hint} workflows, improving reliability and reducing turnaround time by X%.",
            "Turn project bullets into impact statements with stack, scope, and measurable outcome.",
            "Add one summary bullet aligning your strongest skills with the top job requirements.",
        ]
        better_phrasing = [
            "Replace passive phrases with result-first bullets that start with action verbs.",
            "Mention scale using users, transactions, latency, accuracy, or time saved.",
            "Mirror important ATS terms from the JD in skills and experience sections.",
        ]
        missing_keywords = jd_data.required_skills[:8]
        if not missing_keywords:
            missing_keywords = ats.keyword_suggestions[:8]

        return ImprovementSuggestions(
            bullet_rewrites=rewrites,
            missing_keywords=missing_keywords,
            better_phrasing=better_phrasing,
            resume_rewrite=self._build_resume_rewrite(resume_data, jd_data, ats),
        )

    def predict_roles(self, resume_data: ResumeData) -> RolePredictions:
        resume_skills = {skill for values in resume_data.skills.values() for skill in values}
        scored_roles = []
        for role, required_skills in ROLE_LIBRARY.items():
            overlap = len(resume_skills & required_skills)
            confidence = min(95, 40 + overlap * 12 + len(resume_data.experience) * 4)
            scored_roles.append(RolePredictionItem(role=role, confidence=confidence))
        scored_roles.sort(key=lambda item: item.confidence, reverse=True)
        return RolePredictions(recommended_roles=scored_roles[:3])

    def recommend_jobs(self, predictions: RolePredictions) -> JobRecommendations:
        high_match = [item.role for item in predictions.recommended_roles if item.confidence >= 75]
        medium_match = [item.role for item in predictions.recommended_roles if 55 <= item.confidence < 75]
        low_match = [item.role for item in predictions.recommended_roles if item.confidence < 55]
        return JobRecommendations(high_match=high_match, medium_match=medium_match, low_match=low_match)

    def suggest_companies(self, predictions: RolePredictions) -> CompanySuggestions:
        companies: list[CompanySuggestionItem] = []
        for item in predictions.recommended_roles:
            for name, role_fit, reason in COMPANY_LIBRARY.get(item.role, []):
                companies.append(CompanySuggestionItem(name=name, role_fit=role_fit, reason=reason))
        return CompanySuggestions(companies=companies[:6])

    def career_insights(
        self,
        resume_data: ResumeData,
        jd_data: JDData,
        predictions: RolePredictions,
    ) -> CareerInsights:
        resume_skills = {skill for skills in resume_data.skills.values() for skill in skills}
        desired_skills = set(jd_data.required_skills + jd_data.preferred_skills)
        skill_gaps = sorted(desired_skills - resume_skills)
        top_role = predictions.recommended_roles[0].role if predictions.recommended_roles else "Software Engineer"
        roadmap = [
            f"Strengthen {', '.join(skill_gaps[:3]) or 'core product engineering'} through one portfolio-ready project.",
            "Quantify outcomes across experience and project bullets before applying broadly.",
            "Target roles where your current stack already maps to at least 70% of the JD.",
        ]
        return CareerInsights(
            skill_gaps=skill_gaps[:8],
            career_path_suggestions=[
                f"Primary target: {top_role}",
                "Secondary path: move into adjacent product or platform roles if ATS match stays below 65%.",
                "If mismatch remains high, consider a role switch toward positions closer to your strongest shipped work.",
            ],
            learning_roadmap=roadmap,
            trending_skills=["AI tools", "Cloud deployment", "Full stack APIs", "Data storytelling"],
            certifications=["AWS Cloud Practitioner", "Google Data Analytics", "Azure AI Fundamentals"],
        )

    def _extract_experience(self, lines: list[str]) -> list[ExperienceItem]:
        results: list[ExperienceItem] = []
        for line in lines:
            if "|" in line or " at " in line.lower():
                parts = [part.strip() for part in re.split(r"\|| at ", line, flags=re.IGNORECASE) if part.strip()]
                if len(parts) >= 2:
                    duration_match = re.search(r"(\d{4}.*(?:present|current|\d{4}))", line, re.IGNORECASE)
                    results.append(
                        ExperienceItem(
                            role=parts[0],
                            company=parts[1],
                            duration=duration_match.group(1) if duration_match else "",
                        )
                    )
            if len(results) == 4:
                break
        return results

    def _extract_education(self, lines: list[str]) -> list[EducationItem]:
        education_keywords = ("b.tech", "b.e", "bsc", "msc", "mba", "degree", "university", "college")
        matches = []
        for line in lines:
            lowered = line.lower()
            if any(keyword in lowered for keyword in education_keywords):
                matches.append(EducationItem(degree=line, institution="", duration=""))
            if len(matches) == 3:
                break
        return matches

    def _extract_projects(self, lines: list[str], normalized_text: str) -> list[ProjectItem]:
        project_lines = [line for line in lines if "project" in line.lower() or "developed" in line.lower()]
        projects = [
            ProjectItem(
                name=line[:60],
                description=line,
                technologies=[skill for skills in SKILL_TAXONOMY.values() for skill in skills if skill in normalized_text][:4],
            )
            for line in project_lines[:3]
        ]
        return projects

    def _extract_certifications(self, lines: list[str]) -> list[str]:
        return [line for line in lines if "cert" in line.lower()][:4]

    def _extract_role_type(self, lowered_jd: str) -> str:
        for role in ROLE_LIBRARY:
            if role.lower() in lowered_jd:
                return role
        if "full stack" in lowered_jd:
            return "Full Stack Developer"
        if "backend" in lowered_jd:
            return "Backend Engineer"
        if "data analyst" in lowered_jd:
            return "Data Analyst"
        return "Software Engineer"

    def _extract_keywords(self, text: str) -> list[str]:
        words = re.findall(r"[a-zA-Z][a-zA-Z.+#-]{2,}", text.lower())
        stop_words = {
            "with",
            "that",
            "this",
            "from",
            "your",
            "have",
            "will",
            "years",
            "experience",
            "skills",
            "project",
            "team",
        }
        counts = Counter(word for word in words if word not in stop_words)
        return [word for word, _ in counts.most_common(12)]

    def _ratio_score(self, numerator: int, denominator: int, max_weight: int) -> float:
        if denominator <= 0:
            return max_weight * 0.5
        return min(max_weight, (numerator / denominator) * max_weight)

    def _role_similarity_score(self, resume_data: ResumeData, jd_data: JDData) -> float:
        predicted_roles = self.predict_roles(resume_data).recommended_roles
        if not predicted_roles:
            return 7.5
        top_role = predicted_roles[0].role.lower()
        target = jd_data.role_type.lower()
        return 15 if target and target in top_role else 8

    def _build_match_summary(self, total: int, matched_skills: list[str], missing_skills: list[str]) -> str:
        if total >= 80:
            band = "Strong match"
        elif total >= 60:
            band = "Moderate match"
        else:
            band = "Low match"
        matched_text = ", ".join(matched_skills[:4]) or "limited direct overlap"
        missing_text = ", ".join(missing_skills[:4]) or "no major gaps"
        return f"{band} based on current skill alignment. Matched strengths include {matched_text}. Key gaps to address: {missing_text}."

    def _build_resume_rewrite(self, resume_data: ResumeData, jd_data: JDData, ats: ATSAnalysis) -> str:
        headline = jd_data.role_type or "target role"
        core_skills = ", ".join(skill for skills in resume_data.skills.values() for skill in skills[:2]) or "relevant technical skills"
        improvement = ats.improvements[0] if ats.improvements else "Quantify experience with measurable outcomes."
        return (
            f"{resume_data.name or 'Candidate'} is a results-oriented professional targeting {headline} opportunities. "
            f"Core strengths include {core_skills}. "
            f"Experience should be framed with action-led achievements, clear project scope, and metrics. "
            f"Priority improvement: {improvement}"
        )
