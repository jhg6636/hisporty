from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import date, datetime


# Team Schemas
class TeamBase(BaseModel):
    name: str
    logo_url: Optional[str] = None


class TeamCreate(TeamBase):
    pass


class Team(TeamBase):
    id: int

    class Config:
        from_attributes = True


# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    nickname: str


class UserCreate(UserBase):
    password: str
    team_id: int


class User(UserBase):
    id: int
    is_active: bool
    team_id: int
    team: Team
    created_at: datetime

    class Config:
        from_attributes = True


class UserLogin(BaseModel):
    email: EmailStr
    password: str


# Match Schemas
class MatchBase(BaseModel):
    match_date: date
    stadium: str
    status: str
    home_team_id: int
    away_team_id: int
    home_score: int = 0
    away_score: int = 0


class MatchCreate(MatchBase):
    pass


class Match(MatchBase):
    id: int
    home_team: Team
    away_team: Team

    class Config:
        from_attributes = True


class MatchWithReviewCount(Match):
    review_count: int
    average_rating: Optional[float] = None


# Review Schemas
class ReviewBase(BaseModel):
    rating: float = Field(..., ge=0, le=5)
    comment: str
    viewing_location: str
    with_who: Optional[str] = None


class ReviewCreate(ReviewBase):
    match_id: int


class ReviewUpdate(BaseModel):
    rating: Optional[float] = Field(None, ge=0, le=5)
    comment: Optional[str] = None
    viewing_location: Optional[str] = None
    with_who: Optional[str] = None


class Review(ReviewBase):
    id: int
    author_id: int
    match_id: int
    created_at: datetime
    author: User
    likes_count: int = 0

    class Config:
        from_attributes = True


# Auth Schemas
class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    email: Optional[str] = None
