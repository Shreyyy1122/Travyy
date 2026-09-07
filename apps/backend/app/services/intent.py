import json
import os
import re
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
You are a travel intent extraction system.

Extract travel information from the user's request.

Return ONLY a valid JSON object.

Schema:

{
    "destination": "",
    "duration": 0,
    "budget": 0,
    "travellers": 0,
    "interests": [],
    "hotel_type": "",
    "transport": "",
    "notes": ""
}

Rules:

- destination must be a string
- duration must be an integer number of days
- budget must be an integer total trip budget
- travellers must be an integer number of people
- interests must be a JSON array of strings
- hotel_type must be a string
- transport must be a string
- notes must be a string
- Do not use markdown
- Do not use ```json
- Do not add explanations
- Return ONLY JSON
"""


def extract_json(content: str):

    content = content.strip()

    # --------------------------------------------------------
    # Remove markdown code fences if the model still returns them
    # --------------------------------------------------------

    content = re.sub(
        r"^```(?:json)?\s*",
        "",
        content,
        flags=re.IGNORECASE,
    )

    content = re.sub(
        r"\s*```$",
        "",
        content,
    )

    content = content.strip()

    # --------------------------------------------------------
    # Try normal JSON parsing first
    # --------------------------------------------------------

    try:
        return json.loads(content)
    except json.JSONDecodeError:
        pass

    # --------------------------------------------------------
    # If extra text exists, extract the JSON object
    # --------------------------------------------------------

    start = content.find("{")
    end = content.rfind("}")

    if start != -1 and end != -1 and end > start:

        json_text = content[start:end + 1]

        try:
            return json.loads(json_text)
        except json.JSONDecodeError:
            pass

    # --------------------------------------------------------
    # Nothing worked
    # --------------------------------------------------------

    raise ValueError(
        f"LLM did not return valid JSON: {content}"
    )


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

    print("\n" + "=" * 80)
    print("RAW LLM INTENT RESPONSE")
    print("=" * 80)
    print(content)
    print("=" * 80)

    trip = extract_json(content)

    # --------------------------------------------------------
    # Normalize missing fields
    # --------------------------------------------------------

    trip.setdefault("destination", "")
    trip.setdefault("duration", 0)
    trip.setdefault("budget", 0)
    trip.setdefault("travellers", 0)
    trip.setdefault("interests", [])
    trip.setdefault("hotel_type", "")
    trip.setdefault("transport", "")
    trip.setdefault("notes", "")

    return trip