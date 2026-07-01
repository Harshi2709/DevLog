from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# ── Auth Schemas ──────────────────────────────
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str

class UserOut(BaseModel):
    id: int
    name: str
    email: str
    created_at: datetime
    class Config:
        from_attributes = True

class LoginSchema(BaseModel):
    email: EmailStr
    password: str

class TokenSchema(BaseModel):
    access_token: str
    token_type: str

# ── Post Schemas ──────────────────────────────
class PostCreate(BaseModel):
    title: str
    notes: Optional[str] = ""
    github_link: Optional[str] = ""
    tags: Optional[List[str]] = []
    is_important: Optional[bool] = False

class PostOut(BaseModel):
    id: int
    user_id: int
    title: str
    notes: Optional[str]
    github_link: Optional[str]
    tags: Optional[List[str]]
    is_important: bool
    created_at: datetime
    class Config:
        from_attributes = True