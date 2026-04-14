from fastapi import APIRouter
from app.services.scoring_engine import ScoringEngine

router = APIRouter()

@router.post("/recommend")
def get_recommendation():
    # In a real app, get user profile from DB Context
    user_profile = {"goal": "build muscle", "preferences": ["high protein", "low carb"]}
    recent_meals = [] # Fetch from DB
    
    rec = ScoringEngine.generate_recommendation(user_profile, recent_meals)
    return rec
