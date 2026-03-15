"""Horses API"""
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.database import get_db
from app.models import HorseListing

router = APIRouter()


@router.get("/horses")
def list_horses(
    breed: str | None = Query(None),
    purposes: str | None = Query(None),
    budgetMin: int | None = Query(None),
    budgetMax: int | None = Query(None),
    states: str | None = Query(None),
    heightMin: int | None = Query(None),
    heightMax: int | None = Query(None),
    ageMin: int | None = Query(None),
    ageMax: int | None = Query(None),
    query: str | None = Query(None),
    db: Session = Depends(get_db),
):
    q = db.query(HorseListing)
    if breed:
        q = q.filter(HorseListing.breed == breed)
    if purposes:
        purpose_list = [p.strip() for p in purposes.split(",") if p.strip()]
        if purpose_list:
            q = q.filter(HorseListing.purposes.overlap(purpose_list))
    if budgetMin is not None:
        q = q.filter(HorseListing.price >= budgetMin)
    if budgetMax is not None:
        q = q.filter(HorseListing.price <= budgetMax)
    if states:
        q = q.filter(HorseListing.state.in_(s.strip() for s in states.split(",")))
    if heightMin is not None:
        q = q.filter(HorseListing.height >= heightMin)
    if heightMax is not None:
        q = q.filter(HorseListing.height <= heightMax)
    if ageMin is not None:
        q = q.filter(HorseListing.age >= ageMin)
    if ageMax is not None:
        q = q.filter(HorseListing.age <= ageMax)
    if query:
        q = q.filter(
            or_(
                HorseListing.title.ilike(f"%{query}%"),
                HorseListing.description.ilike(f"%{query}%"),
            )
        )
    horses = q.order_by(HorseListing.scraped_at.desc()).limit(100).all()
    return [
        {
            "id": h.id,
            "externalId": h.external_id,
            "source": h.source,
            "sourceUrl": h.source_url,
            "title": h.title,
            "description": h.description,
            "breed": h.breed,
            "age": h.age,
            "height": h.height,
            "price": h.price,
            "location": h.location,
            "state": h.state,
            "images": h.images or [],
            "purposes": h.purposes or [],
            "traits": h.traits or [],
            "scrapedAt": h.scraped_at.isoformat() if h.scraped_at else None,
        }
        for h in horses
    ]


@router.get("/horses/{horse_id}")
def get_horse(horse_id: str, db: Session = Depends(get_db)):
    h = db.query(HorseListing).filter(HorseListing.id == horse_id).first()
    if not h:
        return None
    return {
        "id": h.id,
        "externalId": h.external_id,
        "source": h.source,
        "sourceUrl": h.source_url,
        "title": h.title,
        "description": h.description,
        "breed": h.breed,
        "age": h.age,
        "height": h.height,
        "price": h.price,
        "location": h.location,
        "state": h.state,
        "images": h.images or [],
        "purposes": h.purposes or [],
        "traits": h.traits or [],
        "scrapedAt": h.scraped_at.isoformat() if h.scraped_at else None,
    }
