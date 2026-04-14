from fastapi import APIRouter, HTTPException, Depends
from app.schemas.meal import MealCreate, MealInDB
from typing import List
import uuid

router = APIRouter()

# Mock DB for meals
fake_meals_db: List[MealInDB] = []

@router.post("/log-meal", response_model=MealInDB)
def log_meal(meal: MealCreate):
    # In a real app we'd get user_id from token dependencies
    user_id = "test-user-id"
    
    db_meal = MealInDB(
        id=str(uuid.uuid4()),
        user_id=user_id,
        **meal.model_dump()
    )
    fake_meals_db.append(db_meal)
    
    return db_meal

@router.get("/", response_model=List[MealInDB])
def get_meals():
    # In a real app, query by user_id
    return fake_meals_db
