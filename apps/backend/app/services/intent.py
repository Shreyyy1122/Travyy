import json
import os
import requests

OLLAMA_URL = os.getenv(
    "OLLAMA_URL",
    "http://localhost:11434/api/chat",
)

MODEL = os.getenv(
    "MODEL",
    "qwen2.5:7b",
)

SYSTEM_PROMPT = """
Extract travel information from the user's request.

Return ONLY valid JSON.

Schema:

{
    "destination": "",
    "duration": 0,
    "budget": 0,
    "travellers": "",
    "interests": [],
    "hotel_type": "",
    "transport": "",
    "notes": ""
}

Rules:

- No markdown
- No explanation
- No extra text
- Only JSON
"""


def extract_trip_details(prompt: str):

    payload = {
        "model": MODEL,
        "stream": False,
        "messages": [
            {
                "role": "system",
                "content": SYSTEM_PROMPT,
            },
            {
                "role": "user",
                "content": prompt,
            },
        ],
    }

    response = requests.post(
        OLLAMA_URL,
        json=payload,
        timeout=120,
    )

    response.raise_for_status()

    content = response.json()["message"]["content"]

    return json.loads(content)