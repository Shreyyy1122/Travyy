import json
from pathlib import Path

from app.rag.vector_store import add_documents

DATA_DIR = Path("app/data/cities")


def load_all_cities():

    documents = []

    for file in DATA_DIR.glob("*.json"):

        with open(file, "r", encoding="utf-8") as f:
            data = json.load(f)

        if not isinstance(data, dict):
            raise ValueError(
                f"{file.name} is not in the new city format."
            )

        city_name = data["city"].lower()

        for hotel in data.get("hotels", []):

            documents.append(
                {
                    "id": f"{city_name}_hotel_{hotel['name']}",
                    "text": f"{hotel['name']} hotel in {city_name}",
                    "metadata": {
                        **hotel,
                        "city": city_name,
                        "type": "hotel",
                    },
                }
            )

        for restaurant in data.get("restaurants", []):

            documents.append(
                {
                    "id": f"{city_name}_restaurant_{restaurant['name']}",
                    "text": f"{restaurant['name']} restaurant in {city_name}",
                    "metadata": {
                        **restaurant,
                        "city": city_name,
                        "type": "restaurant",
                    },
                }
            )

        for attraction in data.get("attractions", []):

            documents.append(
                {
                    "id": f"{city_name}_attraction_{attraction['name']}",
                    "text": f"{attraction['name']} attraction in {city_name}",
                    "metadata": {
                        **attraction,
                        "city": city_name,
                        "type": "attraction",
                    },
                }
            )

    add_documents(documents)

    print("=" * 60)
    print(f"Loaded {len(documents)} places into ChromaDB")
    print("=" * 60)