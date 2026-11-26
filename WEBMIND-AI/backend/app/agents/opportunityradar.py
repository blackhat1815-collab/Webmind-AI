from app.agents.base import execute_agent
async def run(prompt: str) -> dict:
    return await execute_agent("OpportunityRadar", prompt, "Find relevant internships, scholarships, hackathons or competitions. Extract organizer, eligibility, location/remote status, deadline and official application URL when evidence supports it. Mark missing details unknown.", prompt + " official internships scholarships hackathons opportunities deadlines")
