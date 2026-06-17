from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, EmailStr
from sqlalchemy.orm import Session
from passlib.context import CryptContext

from app.database import get_db
from app.models import User

router = APIRouter(prefix="/auth", tags=["auth"])

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class SignupRequest(BaseModel):
    firstName: str
    lastName: str
    username: str
    email: EmailStr
    password: str


class LoginRequest(BaseModel):
    emailOrUsername: str
    password: str


def public_user(user: User):
    return {
        "id": str(user.id),
        "firstName": user.first_name,
        "lastName": user.last_name,
        "username": user.username,
        "email": user.email,
    }


@router.post("/signup")
def signup(payload: SignupRequest, db: Session = Depends(get_db)):
    existing_user = (
        db.query(User)
        .filter(
            (User.email == payload.email) |
            (User.username == payload.username)
        )
        .first()
    )

    if existing_user:
        raise HTTPException(
            status_code=409,
            detail="Email or username already exists"
        )

    password_hash = pwd_context.hash(payload.password)

    user = User(
        first_name=payload.firstName,
        last_name=payload.lastName,
        username=payload.username,
        email=payload.email,
        password_hash=password_hash,
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return {"user": public_user(user)}


@router.post("/login")
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = (
        db.query(User)
        .filter(
            (User.email == payload.emailOrUsername) |
            (User.username == payload.emailOrUsername)
        )
        .first()
    )

    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    if not pwd_context.verify(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    return {"user": public_user(user)}


@router.get("/check-username")
def check_username(username: str, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter(User.username == username).first()

    return {
        "available": existing_user is None
    }