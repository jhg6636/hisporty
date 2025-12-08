from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from datetime import date

import models
import schemas
from security import get_password_hash


# User CRUD
def get_user_by_email(db: Session, email: str) -> Optional[models.User]:
    return db.query(models.User).filter(models.User.email == email).first()


def get_user_by_id(db: Session, user_id: int) -> Optional[models.User]:
    return db.query(models.User).filter(models.User.id == user_id).first()


def create_user(db: Session, user: schemas.UserCreate) -> models.User:
    hashed_password = get_password_hash(user.password)
    db_user = models.User(
        email=user.email,
        nickname=user.nickname,
        hashed_password=hashed_password,
        team_id=user.team_id
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


# Team CRUD
def get_teams(db: Session) -> List[models.Team]:
    return db.query(models.Team).all()


def get_team_by_id(db: Session, team_id: int) -> Optional[models.Team]:
    return db.query(models.Team).filter(models.Team.id == team_id).first()


def create_team(db: Session, team: schemas.TeamCreate) -> models.Team:
    db_team = models.Team(**team.dict())
    db.add(db_team)
    db.commit()
    db.refresh(db_team)
    return db_team


# Match CRUD
def get_matches(
    db: Session,
    skip: int = 0,
    limit: int = 100,
    team_id: Optional[int] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None
) -> List[models.Match]:
    query = db.query(models.Match)
    
    if team_id:
        query = query.filter(
            (models.Match.home_team_id == team_id) | 
            (models.Match.away_team_id == team_id)
        )
    
    if start_date:
        query = query.filter(models.Match.match_date >= start_date)
    
    if end_date:
        query = query.filter(models.Match.match_date <= end_date)
    
    return query.order_by(models.Match.match_date.desc()).offset(skip).limit(limit).all()


def get_match_by_id(db: Session, match_id: int) -> Optional[models.Match]:
    return db.query(models.Match).filter(models.Match.id == match_id).first()


def create_match(db: Session, match: schemas.MatchCreate) -> models.Match:
    db_match = models.Match(**match.dict())
    db.add(db_match)
    db.commit()
    db.refresh(db_match)
    return db_match


# Review CRUD
def get_reviews_by_match(db: Session, match_id: int) -> List[models.Review]:
    return db.query(models.Review).filter(models.Review.match_id == match_id).all()


def get_reviews_by_user(db: Session, user_id: int) -> List[models.Review]:
    return db.query(models.Review).filter(models.Review.author_id == user_id).order_by(models.Review.created_at.desc()).all()


def create_review(db: Session, review: schemas.ReviewCreate, user_id: int) -> models.Review:
    db_review = models.Review(
        **review.dict(),
        author_id=user_id
    )
    db.add(db_review)
    db.commit()
    db.refresh(db_review)
    return db_review


def delete_review(db: Session, review_id: int) -> bool:
    review = db.query(models.Review).filter(models.Review.id == review_id).first()
    if review:
        db.delete(review)
        db.commit()
        return True
    return False


def get_match_stats(db: Session, match_id: int) -> dict:
    """Get review count and average rating for a match"""
    stats = db.query(
        func.count(models.Review.id).label('count'),
        func.avg(models.Review.rating).label('avg_rating')
    ).filter(models.Review.match_id == match_id).first()
    
    return {
        'review_count': stats.count or 0,
        'average_rating': float(stats.avg_rating) if stats.avg_rating else None
    }
