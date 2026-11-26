from app.agents.base import execute_agent
async def run(prompt: str) -> dict:
    return await execute_agent("PriceHunter", prompt, "Compare products by model, specifications, strengths, weaknesses and current price only when a source states it. Include retailer/source links and note price volatility. Do not invent prices or stock.", prompt + " product comparison current price specifications India")
