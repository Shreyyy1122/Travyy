import os

from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()

MONGODB_URI = os.getenv(
    "MONGODB_URI",
    "mongodb://localhost:27017"
)

client = MongoClient(MONGODB_URI)

db = client["travyy"]

users_collection = db["users"]
sessions_collection = db["sessions"]
memory_collection = db["memory"]