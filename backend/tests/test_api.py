from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_read_main():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Welcome to NutriSmart SaaS API"}

def test_signup():
    response = client.post(
        "/auth/signup",
        json={"email": "test@example.com", "password": "password", "name": "Test User"}
    )
    assert response.status_code == 201
    assert "access_token" in response.json()

def test_login():
    response = client.post(
        "/auth/login",
        json={"email": "test@example.com", "password": "password"}
    )
    assert response.status_code == 200
    assert "access_token" in response.json()
