from io import BytesIO
from pathlib import Path

import fitz
from docx import Document
from fastapi import UploadFile


class FileParserService:
    async def extract_text(self, file: UploadFile) -> str:
        suffix = Path(file.filename or "").suffix.lower()
        contents = await file.read()
        text = ""

        try:
            if suffix == ".pdf":
                text = self._extract_pdf_text(contents)
            elif suffix == ".docx":
                text = self._extract_docx_text(contents)
            else:
                text = contents.decode("utf-8", errors="ignore")
        except Exception:
            text = contents.decode("utf-8", errors="ignore")

        cleaned = self._clean_text(text)
        if not cleaned.strip():
            raise ValueError("The uploaded file could not be parsed into readable text. Try a text-based PDF or DOCX.")
        return cleaned

    def _extract_pdf_text(self, content: bytes) -> str:
        with fitz.open(stream=content, filetype="pdf") as pdf:
            return "\n".join(page.get_text() for page in pdf)

    def _extract_docx_text(self, content: bytes) -> str:
        document = Document(BytesIO(content))
        return "\n".join(paragraph.text for paragraph in document.paragraphs)

    def _clean_text(self, text: str) -> str:
        lines = [line.strip() for line in text.splitlines()]
        return "\n".join(line for line in lines if line)
