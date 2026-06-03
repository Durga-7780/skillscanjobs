from fastapi import UploadFile
from pymongo.errors import PyMongoError

from app.db.mongodb import get_database
from app.models.documents import ResumeDocument, UserDocument
from app.schemas.analysis import UploadResumeResponse
from app.services.file_parser import FileParserService
from app.services.resume_intelligence import ResumeIntelligenceService


class ResumeStoreService:
    def __init__(self) -> None:
        self.file_parser = FileParserService()
        self.engine = ResumeIntelligenceService()

    async def upload_resume(self, file: UploadFile, user_id: str | None) -> UploadResumeResponse:
        if not (file.filename or "").lower().endswith((".pdf", ".docx", ".txt")):
            raise ValueError("Only PDF, DOCX, and TXT files are supported.")

        text = await self.file_parser.extract_text(file)
        parsed = self.engine.parse_resume(text)
        document = ResumeDocument(
            user_id=user_id,
            file_name=file.filename or "resume",
            raw_text=text,
            parsed_data=parsed.model_dump(),
        )
        try:
            database = get_database()
            if user_id:
                await database["users"].update_one(
                    {"user_id": user_id},
                    {"$setOnInsert": UserDocument(user_id=user_id).model_dump()},
                    upsert=True,
                )

            result = await database["resumes"].insert_one(document.model_dump())
            return UploadResumeResponse(
                message="Resume uploaded and parsed successfully.",
                file_name=document.file_name,
                extracted_text=text,
                parsed_preview=parsed,
                record_id=str(result.inserted_id),
            )
        except PyMongoError:
            return UploadResumeResponse(
                message="Resume parsed successfully, but MongoDB is unavailable so it was not saved.",
                file_name=document.file_name,
                extracted_text=text,
                parsed_preview=parsed,
                record_id=None,
            )
