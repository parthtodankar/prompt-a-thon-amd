from fastapi import APIRouter
from app.services.scoring_engine import ScoringEngine
from app.api.routes.meals import fake_meals_db

router = APIRouter()

@router.post("/health-score")
def get_health_score():
    # In a real app, get user_id from token and fetch their meals
    score_data = ScoringEngine.calculate_health_score(fake_meals_db)
    return score_data
