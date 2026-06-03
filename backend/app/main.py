from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.routes.api import api_router
from app.utils.database_setup import ensure_collections


@asynccontextmanager
async def lifespan(_: FastAPI):
    await ensure_collections()
    yield


app = FastAPI(
    title="Resume Intelligence API",
    version="2.0.0",
    description="Production-ready Resume Intelligence and Job Matching platform API.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router)


@app.get("/health")
async def health_check() -> dict[str, str]:
    return {"status": "ok"}
