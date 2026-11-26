
from app.agents import (
    webpilot,
    researchmind,
    webguardian,
    applymate,
    pricehunter,
    opportunityradar,
    accessweb
)

from app.services.ai_service import ai_available


AGENTS = {
    "WebPilot": webpilot,
    "ResearchMind": researchmind,
    "WebGuardian": webguardian,
    "ApplyMate": applymate,
    "PriceHunter": pricehunter,
    "OpportunityRadar": opportunityradar,
    "AccessWeb": accessweb
}


KEYWORDS = {
    "WebPilot": [
        "browse",
        "website",
        "open url",
        "navigate",
        "browser",
        "visit page",
        "visit https",
        "extract webpage"
    ],

    "ResearchMind": [
        "research",
        "explain",
        "study",
        "sources",
        "report",
        "investigate topic",
        "analyze"
    ],

    "WebGuardian": [
        "scam",
        "safe website",
        "legitimate website",
        "trust",
        "verify website",
        "phishing",
        "suspicious domain"
    ],

    "ApplyMate": [
        "apply",
        "application",
        "resume",
        "eligibility",
        "internship application",
        "cover letter"
    ],

    "PriceHunter": [
        "price",
        "compare product",
        "laptop",
        "phone",
        "shopping",
        "buy",
        "best under"
    ],

    "OpportunityRadar": [
        "internship",
        "scholarship",
        "hackathon",
        "competition",
        "opportunity",
        "fellowship"
    ],

    "AccessWeb": [
        "voice",
        "translate",
        "accessibility",
        "simplify",
        "read aloud",
        "plain language"
    ]
}


def select_agents(prompt: str) -> list[str]:

    lowered = prompt.lower()

    selected = [
        name
        for name, words in KEYWORDS.items()
        if any(word in lowered for word in words)
    ]

    return selected or ["ResearchMind"]


async def execute(prompt: str) -> dict:

    if not ai_available():
        raise RuntimeError(
            "AI model is not configured. "
            "Add OPENAI_API_KEY to backend/.env."
        )

    selected = select_agents(prompt)

    results = []
    plan = []

    for index, name in enumerate(selected, 1):

        plan.append({
            "step": index,
            "agent": name,
            "status": "running"
        })

        result = await AGENTS[name].run(prompt)

        results.append(result)

        plan[-1]["status"] = "completed"

    modes = {
        result.get("mode", "ai_only")
        for result in results
    }

    if "error" in modes:
        mode = "partial_failure"

    elif "live_browser" in modes:
        mode = "live_browser"

    elif "live_page" in modes:
        mode = "live_browser"

    elif "live_ai" in modes:
        mode = "live_ai_web"

    else:
        mode = "ai_only"

    return {
        "mode": mode,
        "status": (
            "partial_failure"
            if mode == "partial_failure"
            else "completed"
        ),
        "request": prompt,
        "plan": plan,
        "agents": selected,
        "results": results,

        "notice": (
            "Completed using the configured AI model. "
            "Public webpage extraction is reported where performed. "
            "Web-search evidence is included where available. "
            "No external forms, purchases or applications were submitted."
        )
    }
