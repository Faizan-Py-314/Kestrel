from fastapi import FastAPI
from routes import users
from database import engin, Base

Base.metadata.create_all(bind=engin)
app = FastAPI()

app.include_router(users.router, prefix='/api/users', tags=['users'])