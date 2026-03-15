"""SQLAlchemy models - mirrors Prisma schema"""
from sqlalchemy import Column, String, Integer, DateTime, Text, ForeignKey, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import ARRAY
from datetime import datetime

from app.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True)
    clerk_id = Column("clerk_id", String, unique=True)
    email = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    profile = relationship("BuyerProfile", back_populates="user", uselist=False)
    matches = relationship("Match", back_populates="user")


class BuyerProfile(Base):
    __tablename__ = "buyer_profiles"

    id = Column(String, primary_key=True)
    user_id = Column("user_id", String, ForeignKey("users.id"), unique=True)
    natural_language_desc = Column("natural_language_desc", Text, nullable=True)
    breed = Column(String)
    purposes = Column(ARRAY(String))
    budget_min = Column(Integer, nullable=True)
    budget_max = Column(Integer, nullable=True)
    location_states = Column("location_states", ARRAY(String))
    height_min = Column(Integer, nullable=True)
    height_max = Column(Integer, nullable=True)
    age_min = Column(Integer, nullable=True)
    age_max = Column(Integer, nullable=True)
    rider_level = Column(String, nullable=True)
    must_have_traits = Column("must_have_traits", ARRAY(String))
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("User", back_populates="profile")


class HorseListing(Base):
    __tablename__ = "horse_listings"

    id = Column(String, primary_key=True)
    external_id = Column("external_id", String, unique=True, nullable=True)
    source = Column(String)
    source_url = Column("source_url", String)
    title = Column(String)
    description = Column(Text)
    breed = Column(String, nullable=True)
    age = Column(Integer, nullable=True)
    height = Column(Integer, nullable=True)
    price = Column(Integer, nullable=True)
    location = Column(String, nullable=True)
    state = Column(String, nullable=True)
    images = Column(ARRAY(String))
    purposes = Column(ARRAY(String))
    traits = Column(ARRAY(String))
    scraped_at = Column("scraped_at", DateTime)
    raw_data = Column("raw_data", JSON, nullable=True)

    matches = relationship("Match", back_populates="horse")


class Match(Base):
    __tablename__ = "matches"

    id = Column(String, primary_key=True)
    user_id = Column("user_id", String, ForeignKey("users.id"))
    horse_id = Column("horse_id", String, ForeignKey("horse_listings.id"))
    score = Column(Integer)
    explanation = Column(Text)
    strengths = Column(ARRAY(String))
    considerations = Column(ARRAY(String))
    seller_questions = Column("seller_questions", ARRAY(String))
    transport_min = Column(Integer, nullable=True)
    transport_max = Column(Integer, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="matches")
    horse = relationship("HorseListing", back_populates="matches")
