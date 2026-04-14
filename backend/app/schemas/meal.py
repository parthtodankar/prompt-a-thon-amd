from pydantic import BaseModel
from typing import Optional

class MealBase(BaseModel):
    name: str
    calories: float
    is_plant_based: bool = False
    log_time: Optional[str] = None

class MealCreate(MealBase):
    pass

class MealInDB(MealBase):
    id: str
    user_id: str
