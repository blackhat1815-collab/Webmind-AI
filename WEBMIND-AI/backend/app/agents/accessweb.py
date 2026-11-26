from app.agents.base import execute_agent
async def run(prompt: str) -> dict:
    return await execute_agent("AccessWeb", prompt, "Provide accessible, plain-language and inclusive content. For translation, preserve meaning and note ambiguity. For accessibility tasks, suggest semantic structure, keyboard access, labels and screen-reader improvements.")
