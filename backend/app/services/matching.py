"""LLM-powered matching engine"""
import json
import uuid
from sqlalchemy.orm import Session
from openai import OpenAI

from app.models import BuyerProfile, HorseListing, Match, User
from app.config import OPENAI_API_KEY, GROQ_API_KEY

# Use shared prompt from packages - for backend we inline it
MATCHING_SYSTEM_PROMPT = """You are an expert Australian equine advisor for EquiMatch AU. Your role is to score how well a horse listing matches a buyer's profile.

## Scoring Guidelines (0-100)
- **90-100**: Exceptional match. Horse meets all key criteria, purposes align strongly, breed fits (or "Any" selected), budget/location work.
- **75-89**: Strong match. Minor gaps but overall excellent fit.
- **60-74**: Good match. Solid fit with some trade-offs.
- **40-59**: Moderate match. Some alignment but notable gaps.
- **20-39**: Weak match. Significant mismatches.
- **0-19**: Poor match. Major incompatibilities.

## Weighting (in order of importance)
1. **Purpose** (heavily weighted): Horse MUST suit at least one buyer purpose.
2. **Breed**: If buyer selected specific breed (not "Any"), breed match is critical. "Any" = ignore breed.
3. **Budget, Location, Height, Age, Rider Level**: Secondary.
4. **Must-have traits**: Missing key ones = penalty.

## Output Format (JSON only)
{"score": <0-100>, "explanation": "<2-3 sentences>", "strengths": ["...", "..."], "considerations": ["...", "..."], "sellerQuestions": ["...", "..."]}
"""


def run_matching(db: Session, user_id: str, profile: BuyerProfile, limit: int = 20):
    """Run matching for a user, create/update Match records."""
    horses = db.query(HorseListing).order_by(HorseListing.scraped_at.desc()).limit(200).all()
    if not horses:
        return

    client = OpenAI(api_key=OPENAI_API_KEY or GROQ_API_KEY) if (OPENAI_API_KEY or GROQ_API_KEY) else None

    for horse in horses[:limit]:
        # Hard filters
        if profile.budget_max and horse.price and horse.price > profile.budget_max * 1.2:
            continue
        if profile.budget_min and horse.price and horse.price < profile.budget_min * 0.5:
            continue
        if profile.breed and profile.breed != "Any" and horse.breed and profile.breed.lower() not in (horse.breed or "").lower():
            continue
        if profile.location_states and "Anywhere" not in profile.location_states and horse.state and horse.state not in profile.location_states:
            continue

        # LLM scoring
        if client:
            try:
                prompt = f"""Buyer profile:
- Breed: {profile.breed}
- Purposes: {', '.join(profile.purposes or [])}
- Budget: ${profile.budget_min or 0}-${profile.budget_max or 'any'}
- Location: {', '.join(profile.location_states or [])}
- Height: {profile.height_min or 'any'}-{profile.height_max or 'any'} cm
- Age: {profile.age_min or 'any'}-{profile.age_max or 'any'}
- Rider level: {profile.rider_level or 'any'}
- Must-have traits: {', '.join(profile.must_have_traits or [])}
- Natural language: {profile.natural_language_desc or 'none'}

Horse listing:
- Title: {horse.title}
- Breed: {horse.breed}
- Age: {horse.age}, Height: {horse.height}cm, Price: ${horse.price or 'N/A'}
- Location: {horse.location}, State: {horse.state}
- Description: {horse.description[:500]}...

Return JSON only."""

                r = client.chat.completions.create(
                    model="gpt-4o-mini",
                    messages=[
                        {"role": "system", "content": MATCHING_SYSTEM_PROMPT},
                        {"role": "user", "content": prompt},
                    ],
                    temperature=0.3,
                )
                text = r.choices[0].message.content
                # Extract JSON
                start = text.find("{")
                end = text.rfind("}") + 1
                if start >= 0 and end > start:
                    data = json.loads(text[start:end])
                else:
                    data = {"score": 50, "explanation": "Unable to score", "strengths": [], "considerations": [], "sellerQuestions": []}
            except Exception:
                data = {"score": 50, "explanation": "Scoring unavailable", "strengths": [], "considerations": [], "sellerQuestions": []}
        else:
            data = {"score": 70, "explanation": "Match (LLM not configured)", "strengths": ["Listing available"], "considerations": [], "sellerQuestions": ["Ask about temperament", "Ask about vet history"]}

        existing = db.query(Match).filter(Match.user_id == user_id, Match.horse_id == horse.id).first()
        if existing:
            existing.score = data.get("score", 50)
            existing.explanation = data.get("explanation", "")
            existing.strengths = data.get("strengths", [])
            existing.considerations = data.get("considerations", [])
            existing.seller_questions = data.get("sellerQuestions", [])
        else:
            m = Match(
                id=str(uuid.uuid4()),
                user_id=user_id,
                horse_id=horse.id,
                score=data.get("score", 50),
                explanation=data.get("explanation", ""),
                strengths=data.get("strengths", []),
                considerations=data.get("considerations", []),
                seller_questions=data.get("sellerQuestions", []),
            )
            db.add(m)
    db.commit()
