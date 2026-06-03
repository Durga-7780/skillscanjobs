from pymongo.errors import CollectionInvalid, OperationFailure

from app.db.mongodb import get_database
from app.schemas.analysis import CollectionSchemaDefinition


COLLECTION_SCHEMAS = [
    CollectionSchemaDefinition(
        name="users",
        validator={
            "$jsonSchema": {
                "bsonType": "object",
                "required": ["user_id", "created_at"],
                "properties": {
                    "user_id": {"bsonType": "string"},
                    "email": {"bsonType": ["string", "null"]},
                    "name": {"bsonType": ["string", "null"]},
                    "created_at": {"bsonType": "date"},
                },
            }
        },
    ),
    CollectionSchemaDefinition(
        name="resumes",
        validator={
            "$jsonSchema": {
                "bsonType": "object",
                "required": ["file_name", "raw_text", "parsed_data", "created_at"],
                "properties": {
                    "user_id": {"bsonType": ["string", "null"]},
                    "file_name": {"bsonType": "string"},
                    "raw_text": {"bsonType": "string"},
                    "parsed_data": {"bsonType": "object"},
                    "created_at": {"bsonType": "date"},
                },
            }
        },
    ),
    CollectionSchemaDefinition(
        name="job_descriptions",
        validator={
            "$jsonSchema": {
                "bsonType": "object",
                "required": ["raw_text", "parsed_data", "created_at"],
                "properties": {
                    "user_id": {"bsonType": ["string", "null"]},
                    "raw_text": {"bsonType": "string"},
                    "parsed_data": {"bsonType": "object"},
                    "created_at": {"bsonType": "date"},
                },
            }
        },
    ),
    CollectionSchemaDefinition(
        name="analysis_results",
        validator={
            "$jsonSchema": {
                "bsonType": "object",
                "required": ["result", "created_at"],
                "properties": {
                    "user_id": {"bsonType": ["string", "null"]},
                    "resume_id": {"bsonType": ["string", "null"]},
                    "job_description_id": {"bsonType": ["string", "null"]},
                    "result": {"bsonType": "object"},
                    "created_at": {"bsonType": "date"},
                },
            }
        },
    ),
]


async def ensure_collections() -> None:
    database = get_database()
    existing = await database.list_collection_names()
    for schema in COLLECTION_SCHEMAS:
        if schema.name not in existing:
            try:
                await database.create_collection(schema.name, validator=schema.validator)
            except CollectionInvalid:
                continue
        else:
            try:
                await database.command("collMod", schema.name, validator=schema.validator)
            except OperationFailure:
                continue

