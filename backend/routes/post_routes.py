from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_, cast, String
from typing import Optional, List
from database.db import get_db
from models.models import Post, User
from schemas.schemas import PostCreate, PostOut
from auth.auth import get_current_user
from datetime import datetime, timedelta

router = APIRouter(prefix="/posts", tags=["Posts"])

@router.post("", response_model=PostOut, status_code=201)
def create_post(post: PostCreate, db: Session = Depends(get_db),
                current_user: User = Depends(get_current_user)):
    new_post = Post(**post.dict(), user_id=current_user.id)
    db.add(new_post)
    db.commit()
    db.refresh(new_post)
    return new_post

@router.get("", response_model=List[PostOut])
def get_posts(
    filter: Optional[str] = Query(None),
    q: Optional[str] = Query(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(Post).filter(Post.user_id == current_user.id)

    if q:
        query = query.filter(
            or_(
                Post.title.ilike(f"%{q}%"),
                Post.notes.ilike(f"%{q}%"),
                cast(Post.tags, String).ilike(f"%{q}%")
            )
        )
    if filter == "important":
        query = query.filter(Post.is_important == True)
    if filter == "recent":
        since = datetime.utcnow() - timedelta(days=7)
        query = query.filter(Post.created_at >= since)

    return query.order_by(Post.created_at.desc()).all()

@router.put("/{post_id}/important", response_model=PostOut)
def toggle_important(post_id: int, db: Session = Depends(get_db),
                     current_user: User = Depends(get_current_user)):
    post = db.query(Post).filter(Post.id == post_id, Post.user_id == current_user.id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    post.is_important = not post.is_important
    db.commit()
    db.refresh(post)
    return post