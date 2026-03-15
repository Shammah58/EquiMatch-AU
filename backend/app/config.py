"""Configuration"""
import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://localhost/equimatch")
CLERK_SECRET_KEY = os.getenv("CLERK_SECRET_KEY", "")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
CHROMA_PATH = os.getenv("CHROMA_PATH", "./chroma_data")
