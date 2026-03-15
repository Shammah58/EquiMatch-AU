"""
EquiMatch AU - FastAPI Backend
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import profiles, matches, horses, scrape, transport

app = FastAPI(
    title="EquiMatch AU API",
    description="Horse matching platform for Australian buyers",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(profiles.router, prefix="/api", tags=["profiles"])
app.include_router(matches.router, prefix="/api", tags=["matches"])
app.include_router(horses.router, prefix="/api", tags=["horses"])
app.include_router(scrape.router, prefix="/api", tags=["scrape"])
app.include_router(transport.router, prefix="/api", tags=["transport"])


@app.get("/health")
def health():
    return {"status": "ok"}
