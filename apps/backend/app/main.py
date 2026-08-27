from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.chat import router as chat_router
from app.rag.load_city_data import load_all_cities


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("=" * 60)
    print("Loading city data into ChromaDB...")
    load_all_cities()
    print("Travyy AI Ready")
    print("=" * 60)
    yield


app = FastAPI(
    title="Travyy AI",
    lifespan=lifespan,
)

# -------------------------------------------------------
# CORS
# -------------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------------------------------
# Routes
# -------------------------------------------------------

app.include_router(chat_router)


@app.get("/")
def root():
    return {
        "message": "Travyy AI Backend Running"
    }