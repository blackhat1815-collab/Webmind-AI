from app.agents.base import execute_agent
async def run(prompt: str) -> dict:
    return await execute_agent("ApplyMate", prompt, "Help prepare an application: extract requirements, eligibility, documents, deadlines and a tailored checklist. Draft application material when requested, but never submit applications or claim submission.", prompt + " official application requirements eligibility deadline")
