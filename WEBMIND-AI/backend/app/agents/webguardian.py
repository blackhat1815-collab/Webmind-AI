from app.agents.base import execute_agent
async def run(prompt: str) -> dict:
    return await execute_agent("WebGuardian", prompt, "Assess website/domain trust signals using public evidence. Separate confirmed facts from risk indicators. Never guarantee a site is safe or malicious based only on search snippets. Recommend safe verification steps and do not ask users to enter credentials.", prompt + " domain reputation phishing scam security reports")
