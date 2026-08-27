import json
from pathlib import Path

MEMORY_FILE = Path("app/data/memory.json")


def _load():
    if not MEMORY_FILE.exists():
        return {}

    with open(MEMORY_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


def _save(data):
    with open(MEMORY_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)


def get_memory(user_id="default"):
    data = _load()
    return data.get(user_id, {})


def update_memory(user_id="default", **kwargs):
    data = _load()

    profile = data.get(user_id, {})

    for key, value in kwargs.items():
        if value is not None:
            profile[key] = value

    data[user_id] = profile

    _save(data)


def clear_memory(user_id="default"):
    data = _load()

    if user_id in data:
        del data[user_id]

    _save(data)