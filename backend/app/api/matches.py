"""Matches API - LLM-powered matching"""
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional
import uuid

from app.database import get_db
from app.models import BuyerProfile, HorseListing, Match, User
from app.services.matching import run_matching

router = APIRouter()


@router.get("/matches")
def get_matches(
    userId: str = Query(...),
    limit: int = Query(10, le=50),
    db: Session = Depends(get_db),
):
    # Resolve clerk id to internal user id
    user = db.query(User).filter(User.clerk_id == userId).first()
    if not user:
        return []

    matches = (
        db.query(Match)
        .filter(Match.user_id == user.id)
        .order_by(Match.score.desc())
        .limit(limit)
        .all()
    )

    result = []
    for m in matches:
        horse = m.horse
        result.append({
            "horseId": horse.id,
            "horse": {
                "id": horse.id,
                "externalId": horse.external_id,
                "source": horse.source,
                "sourceUrl": horse.source_url,
                "title": horse.title,
                "description": horse.description,
                "breed": horse.breed,
                "age": horse.age,
                "height": horse.height,
                "price": horse.price,
                "location": horse.location,
                "state": horse.state,
                "images": horse.images or [],
                "purposes": horse.purposes or [],
                "traits": horse.traits or [],
                "scrapedAt": horse.scraped_at.isoformat() if horse.scraped_at else None,
            },
            "score": m.score,
            "explanation": m.explanation,
            "strengths": m.strengths or [],
            "considerations": m.considerations or [],
            "sellerQuestions": m.seller_questions or [],
            "transportEstimate": {
                "fromState": horse.state or "",
                "toState": "",
                "estimatedCostMin": m.transport_min or 0,
                "estimatedCostMax": m.transport_max or 0,
                "currency": "AUD",
            } if m.transport_min else None,
        })
    return result


@router.post("/matches/refresh")
def refresh_matches(
    userId: str = Query(...),
    db: Session = Depends(get_db),
):
    """Trigger matching for a user. Called by cron or on-demand."""
    user = db.query(User).filter(User.clerk_id == userId).first()
    if not user:
        return {"status": "user_not_found"}

    profile = db.query(BuyerProfile).filter(BuyerProfile.user_id == user.id).first()
    if not profile:
        return {"status": "no_profile"}

    run_matching(db, user.id, profile)
    return {"status": "ok"}
