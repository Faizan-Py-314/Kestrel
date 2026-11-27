from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase

SQLALCHAMY_URL = 'sqlite:///./monitors.db'

engin = create_engine(SQLALCHAMY_URL, connect_args={'check_same_thread': False})

LocalSession = sessionmaker(autoflush=False, autocommit=False, bind=engin)

class Base(DeclarativeBase):
    pass

def get_db():
    with LocalSession() as session:
        yield session

