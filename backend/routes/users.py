from typing import Annotated
from datetime import timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy import select
from sqlalchemy.orm import Session
from database import get_db
import models
from schemas import UserCreate, UserResponse, Token
from config import settings
from auth import CurrentUser, hash_password, verify_password, create_access_token

router = APIRouter()

@router.post('', response_model=UserResponse)
def create_user(user: UserCreate, db: Annotated[Session, Depends(get_db)]):
    result = db.execute(select(models.User).where(models.User.username == user.username))
    user_exist = result.scalars().first()

    if user_exist:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="User already exist")
    
    result = db.execute(select(models.User).where(models.User.email == user.email))
    email_exist = result.scalars().first()

    if email_exist:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already exist")

    new_user = models.User(
        username = user.username,
        email = user.email,
        hash_password = hash_password(user.hash_password)
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user

@router.post('/token', response_model=Token)
def login_for_access_token(form: Annotated[OAuth2PasswordRequestForm, Depends()], db: Annotated[Session, Depends(get_db)]):
    result = db.execute(select(models.User).where(models.User.email == form.username))
    user = result.scalars().first()

    if not user or not verify_password(form.password, user.hash_password):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Incorrect email or password")

    access_token_expire = timedelta(minutes=settings.access_token_expir_minutes)
    access_token = create_access_token({'sub': str(user.id)}, access_token_expire)

    return Token(access_token=access_token, token_type='Bearer')

@router.get('/me', response_model=UserResponse)
def get_curren_user(current_user: CurrentUser):
    return current_user

@router.get('/{user_id}', response_model=UserResponse)
def get_user(user_id: int, db: Annotated[Session, Depends(get_db)]):
    result = db.execute(select(models.User).where(models.User.id == user_id))
    user = result.scalars().first()

    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User Not exist")

    return user

