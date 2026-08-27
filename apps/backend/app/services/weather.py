import requests

CITIES = {
    "goa": (15.2993, 74.1240),
    "ladakh": (34.1526, 77.5770),
    "delhi": (28.6139, 77.2090),
    "mumbai": (19.0760, 72.8777),
    "kerala": (10.8505, 76.2711),
    "jaipur": (26.9124, 75.7873),
    "manali": (32.2396, 77.1887),
    "rishikesh": (30.0869, 78.2676),
}


def get_weather(place: str):
    place = place.lower()

    if place not in CITIES:
        return None

    lat, lon = CITIES[place]

    url = (
        "https://api.open-meteo.com/v1/forecast"
        f"?latitude={lat}"
        f"&longitude={lon}"
        "&current=temperature_2m,weather_code,wind_speed_10m"
    )

    data = requests.get(url, timeout=10).json()

    current = data["current"]

    return {
        "place": place.title(),
        "temperature": current["temperature_2m"],
        "wind": current["wind_speed_10m"],
        "weather_code": current["weather_code"],
    }