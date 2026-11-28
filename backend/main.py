from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import users
from database import engin, Base

Base.metadata.create_all(bind=engin)
app = FastAPI()

app.include_router(users.router, prefix='/api/users', tags=['users'])

origins = [
    'http://localhost:5173',
    "http://127.0.0.1:5173",
    'http://192.168.100.31:5173'

]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

