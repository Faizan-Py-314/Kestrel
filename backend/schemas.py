from pydantic import BaseModel, Field, EmailStr

class User(BaseModel):
    username: str = Field(min_length=1, max_length=200)
    email: EmailStr

class UserCreate(User):
    hash_password: str = Field(min_length=1, max_length=400)

class UserResponse(User):
    id: int

class Token(BaseModel):
    access_token: str
    token_type: str

class Monitor(BaseModel):
    monitor_name: str = Field(min_length=1, max_length=200)
    end_point: str = Field(min_length=1, max_length=400)

class MonitorCreate(Monitor):
    pass

class MonitorResponse(Monitor):
    status: str
    user_id: int
