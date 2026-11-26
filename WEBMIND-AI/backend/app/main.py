import os
import logging
from fastapi import FastAPI
from sqlalchemy import text
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database.connection import Base, engine
from app.database import models  # ensure models are registered before create_all
from app.routes import auth, tasks, modules

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
Base.metadata.create_all(bind=engine)
app = FastAPI(title=settings.app_name, version="1.0.0", description="WEBMIND AI — AI-assisted multi-agent research workspace.")

# Optional extra origin(s) from the FRONTEND_URL environment variable (comma-separated)
extra_origins = [o.strip().rstrip("/") for o in os.getenv("FRONTEND_URL", "").split(",") if o.strip()]

origins = list(dict.fromkeys([
    settings.frontend_origin,
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://frontend-five-chi-amns7o0ndp.vercel.app",
    *extra_origins,
]))

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    # Allows every Vercel address of this project (production, branch and per-deployment URLs)
    allow_origin_regex=r"https://frontend-[a-z0-9-]+\.vercel\.app",
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)
app.include_router(auth.router); app.include_router(tasks.router); app.include_router(modules.router)

@app.get("/")
def root():
    return {"name": settings.app_name, "status": "online", "docs": "/docs"}

@app.get("/api/health")
def health():
    from app.services.ai_service import ai_available
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        database_status = "ok"
    except Exception:
        logging.exception("Health check database failure")
        database_status = "error"
    return {"status": "ok" if database_status == "ok" else "degraded", "database": database_status,
            "ai_model_configured": ai_available(), "web_search_configured": bool(settings.tavily_api_key),
            "message": "API and database are reachable. Provider keys are required for AI and live search."}