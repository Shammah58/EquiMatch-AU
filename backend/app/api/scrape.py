"""Scraping API"""
from fastapi import APIRouter, Depends
from app.database import get_db
from app.services.scraper import run_daily_scrape

router = APIRouter()


@router.post("/scrape/trigger")
def trigger_scrape(db=Depends(get_db)):
    """Manually trigger scrape. In production, call from cron."""
    run_daily_scrape(db)
    return {"status": "ok"}
