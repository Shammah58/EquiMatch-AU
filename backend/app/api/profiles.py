"""Profile API"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional

from app.database import get_db
from app.models import BuyerProfile, User
from app.auth import get_current_user_id

router = APIRouter()


class ProfileCreate(BaseModel):
    userId: str
    naturalLanguageDescription: Optional[str] = None
    breed: str
    purposes: list[str]
    budgetMin: Optional[int] = None
    budgetMax: Optional[int] = None
    locationStates: list[str]
    heightMin: Optional[int] = None
    heightMax: Optional[int] = None
    ageMin: Optional[int] = None
    ageMax: Optional[int] = None
    riderLevel: Optional[str] = None
    mustHaveTraits: Optional[list[str]] = None


@router.get("/profiles/{user_id}")
def get_profile(user_id: str, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.clerk_id == user_id).first()
    if not user:
        return None
    profile = db.query(BuyerProfile).filter(BuyerProfile.user_id == user.id).first()
    if not profile:
        return None
    return {
        "id": profile.id,
        "userId": user.clerk_id,
        "naturalLanguageDescription": profile.natural_language_desc,
        "breed": profile.breed,
        "purposes": profile.purposes or [],
        "budgetMin": profile.budget_min,
        "budgetMax": profile.budget_max,
        "locationStates": profile.location_states or [],
        "heightMin": profile.height_min,
        "heightMax": profile.height_max,
        "ageMin": profile.age_min,
        "ageMax": profile.age_max,
        "riderLevel": profile.rider_level,
        "mustHaveTraits": profile.must_have_traits or [],
    }


@router.post("/profiles")
def upsert_profile(data: ProfileCreate, db: Session = Depends(get_db)):
    import uuid
    user = db.query(User).filter(User.clerk_id == data.userId).first()
    if not user:
        user = User(id=str(uuid.uuid4()), clerk_id=data.userId)
        db.add(user)
        db.commit()
        db.refresh(user)

    profile = db.query(BuyerProfile).filter(BuyerProfile.user_id == user.id).first()
    if profile:
        profile.natural_language_desc = data.naturalLanguageDescription
        profile.breed = data.breed
        profile.purposes = data.purposes
        profile.budget_min = data.budgetMin
        profile.budget_max = data.budgetMax
        profile.location_states = data.locationStates
        profile.height_min = data.heightMin
        profile.height_max = data.heightMax
        profile.age_min = data.ageMin
        profile.age_max = data.ageMax
        profile.rider_level = data.riderLevel
        profile.must_have_traits = data.mustHaveTraits or []
    else:
        profile = BuyerProfile(
            id=str(uuid.uuid4()),
            user_id=user.id,
            natural_language_desc=data.naturalLanguageDescription,
            breed=data.breed,
            purposes=data.purposes,
            budget_min=data.budgetMin,
            budget_max=data.budgetMax,
            location_states=data.locationStates,
            height_min=data.heightMin,
            height_max=data.heightMax,
            age_min=data.ageMin,
            age_max=data.ageMax,
            rider_level=data.riderLevel,
            must_have_traits=data.mustHaveTraits or [],
        )
        db.add(profile)
    db.commit()
    db.refresh(profile)
    return {
        "id": profile.id,
        "userId": data.userId,
        "naturalLanguageDescription": profile.natural_language_desc,
        "breed": profile.breed,
        "purposes": profile.purposes,
        "budgetMin": profile.budget_min,
        "budgetMax": profile.budget_max,
        "locationStates": profile.location_states,
        "heightMin": profile.height_min,
        "heightMax": profile.height_max,
        "ageMin": profile.age_min,
        "ageMax": profile.age_max,
        "riderLevel": profile.rider_level,
        "mustHaveTraits": profile.must_have_traits,
    }
