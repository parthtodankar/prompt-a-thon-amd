class ScoringEngine:
    @staticmethod
    def calculate_health_score(meals: list) -> dict:
        \"\"\"
        Deterministic logic to calculate an overall health score
        from a list of meals.
        \"\"\"
        base_score = 100
        penalties = 0
        bonuses = 0
        total_calories = 0
        
        for meal in meals:
            total_calories += meal.calories
            if meal.calories > 800:
                penalties += 5
            if meal.is_plant_based:
                bonuses += 2
                
        final_score = base_score - penalties + bonuses
        final_score = max(0, min(100, final_score)) # clamp 0-100
        
        return {
            "score": final_score,
            "total_calories": total_calories,
            "interpretation": "Good" if final_score > 75 else "Needs Improvement"
        }

    @staticmethod
    def generate_recommendation(user_profile: dict, recent_meals: list) -> dict:
        \"\"\"
        Basic contextual recommendation.
        \"\"\"
        # Placeholder logic
        return {
            "meal_plan": "Grilled Salmon with Asparagus",
            "reasoning": "High protein needed based on your recent activity logs and lack of Omega-3s in your recent meals.",
            "health_score_impact": "+5"
        }
