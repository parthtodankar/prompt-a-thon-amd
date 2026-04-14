from fastapi import APIRouter, HTTPException, status
from app.schemas.user import UserCreate, UserLogin, Token, UserInDB
from app.core.security import get_password_hash, verify_password, create_access_token
import uuid

router = APIRouter()

# Mock internal DB
fake_users_db: dict[str, UserInDB] = {}

@router.post("/signup", response_model=Token, status_code=status.HTTP_201_CREATED)
def signup(user: UserCreate):
    if user.email in fake_users_db:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered",
        )
    
    hashed_password = get_password_hash(user.password)
    user_id = str(uuid.uuid4())
    
    db_user = UserInDB(
        id=user_id,
        email=user.email,
        name=user.name,
        hashed_password=hashed_password
    )
    fake_users_db[user.email] = db_user
    
    access_token = create_access_token(data={"sub": user.email, "user_id": user_id})
    return {"access_token": access_token, "token_type": "bearer"}

@router.post("/login", response_model=Token)
def login(user: UserLogin):
    db_user = fake_users_db.get(user.email)
    if not db_user or not verify_password(user.password, db_user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = create_access_token(data={"sub": db_user.email, "user_id": db_user.id})
    return {"access_token": access_token, "token_type": "bearer"}
