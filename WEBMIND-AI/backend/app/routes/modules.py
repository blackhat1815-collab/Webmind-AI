import logging
from fastapi import APIRouter, Depends, HTTPException
from app.schemas import BrowserVisitInput
from app.security import get_current_user
from app.database.models import User
from app.services.browser_service import visit_public_page
from app.config import settings
from app.services.ai_service import ai_available
from app.agents.orchestrator import AGENTS
from app.schemas import TaskInput

router = APIRouter(prefix="/api/modules", tags=["modules"])
logger = logging.getLogger(__name__)
MODULES = [
 {"id":"webpilot","name":"WebPilot","description":"Public website navigation and page extraction"},
 {"id":"researchmind","name":"ResearchMind","description":"Evidence-based research and reporting"},
 {"id":"webguardian","name":"WebGuardian","description":"Website reputation and phishing risk analysis"},
 {"id":"applymate","name":"ApplyMate","description":"Application preparation and eligibility analysis"},
 {"id":"pricehunter","name":"PriceHunter","description":"Product research and comparison"},
 {"id":"opportunityradar","name":"OpportunityRadar","description":"Internship, scholarship and hackathon discovery"},
 {"id":"accessweb","name":"AccessWeb","description":"Accessible writing, simplification and translation"},
]

@router.get("")
def list_modules(user: User = Depends(get_current_user)):
    return MODULES

@router.post("/webpilot/visit")
async def webpilot_visit(data: BrowserVisitInput, user: User = Depends(get_current_user)):
    try:
        return await visit_public_page(data.url)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        logger.exception("WebPilot page extraction failed")
        raise HTTPException(status_code=502, detail=f"Could not retrieve this page: {type(exc).__name__}")

@router.get("/status")
def integration_status(user: User = Depends(get_current_user)):
    return {"ai_model_configured": ai_available(), "web_search_configured": bool(settings.tavily_api_key), "browser": "httpx_html_reader", "agents": len(MODULES)}

@router.post("/{module_id}/run")
async def run_module(module_id: str, data: TaskInput, user: User = Depends(get_current_user)):
    mapping = {"webpilot":"WebPilot", "researchmind":"ResearchMind", "webguardian":"WebGuardian", "applymate":"ApplyMate", "pricehunter":"PriceHunter", "opportunityradar":"OpportunityRadar", "accessweb":"AccessWeb"}
    if module_id not in mapping:
        raise HTTPException(status_code=404, detail="Unknown module.")
    if not ai_available():
        raise HTTPException(status_code=503, detail="AI model is not configured. Add OPENAI_API_KEY to backend/.env and restart the backend.")
    try:
        result = await AGENTS[mapping[module_id]].run(data.prompt)
        return {"status":"completed", "mode":result["mode"], "result":result}
    except RuntimeError as exc:
        logger.exception("Module provider error")
        raise HTTPException(status_code=503, detail=str(exc))
    except Exception:
        logger.exception("Module execution failed")
        raise HTTPException(status_code=500, detail="Module execution failed. Check backend logs.")
