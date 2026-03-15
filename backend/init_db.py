"""Create database tables"""
from app.database import engine, Base
from app.models import User, BuyerProfile, HorseListing, Match

if __name__ == "__main__":
    Base.metadata.create_all(bind=engine)
    print("Tables created.")
