from app.schemas.analysis import AnalyzeResponse


def build_analysis_prompt(resume_text: str, jd_text: str) -> str:
    schema_hint = AnalyzeResponse.model_json_schema()
    return f"""
You are a production resume intelligence system.
Return strict JSON only with no markdown, prose, or code fences.
Follow this JSON schema structure closely:
{schema_hint}

Scoring weights:
- Skills Match: 40
- Keyword Match: 25
- Experience Match: 20
- Role Similarity: 15

Rules:
- Do not hallucinate skills that are absent from the resume.
- Keep suggestions practical and UI-friendly.
- Use realistic 2025 hiring trends.
- Output concise, actionable bullet-style strings in arrays.

Resume:
{resume_text}

Job Description:
{jd_text}
"""

