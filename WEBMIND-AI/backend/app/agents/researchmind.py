from app.agents.base import execute_agent
async def run(prompt: str) -> dict:
    return await execute_agent("ResearchMind", prompt, "Conduct structured research. Summarize key findings, explain disagreements, give a concise conclusion and include source URLs.", prompt)
