"""Playwright-based horse listing scraper"""
from datetime import datetime
import uuid
from sqlalchemy.orm import Session

from app.models import HorseListing
from app.database import SessionLocal

# Demo/placeholder scraper - in production, implement real site scraping
def run_daily_scrape(db: Session):
    """Scrape horse listings from configured sources. Placeholder adds sample data."""
    # Placeholder: add a few sample listings for development
    samples = [
        {
            "title": "16hh Warmblood Gelding - Dressage",
            "description": "Beautiful 8yo warmblood gelding, schoolmaster type. Competed to Medium level dressage. Quiet and willing.",
            "breed": "Warmblood",
            "age": 8,
            "height": 163,
            "price": 35000,
            "state": "NSW",
            "location": "Hunter Valley, NSW",
            "purposes": ["Dressage", "Leisure / Pleasure"],
            "traits": ["quiet", "experienced", "good to float"],
        },
        {
            "title": "14.2hh Welsh Pony - Pony Club",
            "description": "Safe and sensible Welsh Pony, perfect for Pony Club. Has done everything - games, dressage, jumping.",
            "breed": "Welsh Pony",
            "age": 12,
            "height": 147,
            "price": 12000,
            "state": "VIC",
            "location": "Mornington Peninsula, VIC",
            "purposes": ["Pony Club", "Trail Riding / Hacking", "Leisure / Pleasure"],
            "traits": ["safe", "sensible", "allrounder"],
        },
        {
            "title": "15.3hh Australian Stock Horse",
            "description": "Versatile ASH, suitable for campdrafting, trail riding, or general pleasure. 6 years old.",
            "breed": "Australian Stock Horse",
            "age": 6,
            "height": 160,
            "price": 18000,
            "state": "QLD",
            "location": "Toowoomba, QLD",
            "purposes": ["Western Riding", "Trail Riding / Hacking", "Leisure / Pleasure"],
            "traits": ["versatile", "quiet", "good to float"],
        },
    ]

    for s in samples:
        ext_id = f"sample-{s['breed'].lower().replace(' ', '-')}-{s['age']}"
        existing = db.query(HorseListing).filter(HorseListing.external_id == ext_id).first()
        if existing:
            continue
        h = HorseListing(
            id=str(uuid.uuid4()),
            external_id=ext_id,
            source="equimatch-demo",
            source_url="https://example.com/listing",
            title=s["title"],
            description=s["description"],
            breed=s["breed"],
            age=s["age"],
            height=s["height"],
            price=s["price"],
            state=s["state"],
            location=s["location"],
            images=["https://placehold.co/600x400/F5F0E6/6B6B6B?text=Horse"],
            purposes=s["purposes"],
            traits=s["traits"],
            scraped_at=datetime.utcnow(),
        )
        db.add(h)
    db.commit()
