from pathlib import Path


PROMPT_PATH = Path("app/prompts/planner_prompt.txt")


def load_planner_prompt():
    return PROMPT_PATH.read_text(encoding="utf-8")