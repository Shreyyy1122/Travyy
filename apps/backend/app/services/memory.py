import json
from pathlib import Path

import requests

MEMORY_FILE = Path(__file__).parent.parent / "data" / "memory.json"

OLLAMA_URL = "http://localhost:11434/api/chat"

MODEL = "qwen2.5:7b"


def load_memory():
    if MEMORY_FILE.exists():
        with open(MEMORY_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}


def save_memory(memory):
    with open(MEMORY_FILE, "w", encoding="utf-8") as f:
        json.dump(memory, f, indent=4)


def update_memory(user_message: str):

    memory = load_memory()

    prompt = f"""
You are an AI memory extractor.

Extract only useful travel preferences.

Return ONLY valid JSON.

Current Memory:
{json.dumps(memory)}

User Message:
{user_message}

Possible keys:

destination
budget
days
food
hotel_type
travel_style
transport
companions
interests

Update existing values if necessary.

Return JSON only.
"""

    payload = {
        "model": MODEL,
        "messages": [
            {
                "role": "user",
                "content": prompt,
            }
        ],
        "stream": False,
    }

    response = requests.post(
        OLLAMA_URL,
        json=payload,
        timeout=300,
    )

    response.raise_for_status()

    data = response.json()

    reply = data["message"]["content"]

    try:

        new_memory = json.loads(reply)

        memory.update(new_memory)

        save_memory(memory)

    except Exception:
        pass

    return memory