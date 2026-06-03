import json

import google.generativeai as genai

from app.core.config import settings


class GeminiClient:
    def __init__(self) -> None:
        self.enabled = bool(settings.gemini_api_key)
        if self.enabled:
            genai.configure(api_key=settings.gemini_api_key)
            self.model = genai.GenerativeModel(settings.gemini_model)
        else:
            self.model = None

    async def generate_json(self, prompt: str) -> dict | None:
        if not self.enabled or self.model is None:
            return None
        try:
            response = await self.model.generate_content_async(prompt)
            text = (response.text or "").strip()
            text = text.removeprefix("```json").removeprefix("```").removesuffix("```").strip()
            return json.loads(text)
        except Exception:
            return None
