from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import auth, recommendations, health, meals

app = FastAPI(
    title="NutriSmart API",
    description="SaaS AI-powered nutrition assistant",
    version="1.0.0",
)

# Configure CORS for frontend access
origins = [
    "http://localhost:5173", # Default Vite port
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(recommendations.router, prefix="/recommendations", tags=["recommendations"])
app.include_router(health.router, prefix="/health", tags=["health"])
app.include_router(meals.router, prefix="/meals", tags=["meals"])

@app.get("/")
def read_root():
    return {"message": "Welcome to NutriSmart SaaS API"}
