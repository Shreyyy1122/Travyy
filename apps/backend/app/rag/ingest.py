import json
from pathlib import Path

from app.rag.vector_store import add_documents

DATA_DIR = Path("app/data")


def load_json(file_path):
    with open(file_path, "r", encoding="utf-8") as f:
        return json.load(f)


def ingest():
    documents = []

    for json_file in DATA_DIR.glob("*.json"):

        if json_file.name == "memory.json":
            continue

        city = json_file.stem
        items = load_json(json_file)

        if not isinstance(items, list):
            continue

        for index, item in enumerate(items):

            text = f"""
City: {city}

Type: {item.get('type','')}

Name: {item.get('name','')}

Location: {item.get('location','')}

Description: {item.get('description','')}

Price: {item.get('price','')}

Rating: {item.get('rating','')}
"""

            documents.append(
                {
                    "id": f"{city}_{index}",
                    "text": text,
                    "metadata": {
                        "city": city,
                        "type": item.get("type"),
                        "name": item.get("name"),
                        "location": item.get("location"),
                        "price": item.get("price"),
                        "rating": item.get("rating"),
                    },
                }
            )

    add_documents(documents)

    print(f"Ingested {len(documents)} documents.")


if __name__ == "__main__":
    ingest()