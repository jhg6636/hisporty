from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import date

import crud
import schemas
from database import get_db

router = APIRouter(prefix="/api/matches", tags=["matches"])


@router.get("/", response_model=List[schemas.MatchWithReviewCount])
def get_matches(
    skip: int = 0,
    limit: int = 100,
    team_id: Optional[int] = Query(None, description="Filter by team ID"),
    start_date: Optional[date] = Query(None, description="Filter from date"),
    end_date: Optional[date] = Query(None, description="Filter to date"),
    db: Session = Depends(get_db)
):
    """Get all matches with optional filters"""
    matches = crud.get_matches(
        db,
        skip=skip,
        limit=limit,
        team_id=team_id,
        start_date=start_date,
        end_date=end_date
    )
    
    # Add review stats to each match
    result = []
    for match in matches:
        stats = crud.get_match_stats(db, match.id)
        match_dict = schemas.Match.from_orm(match).dict()
        match_dict['review_count'] = stats['review_count']
        match_dict['average_rating'] = stats['average_rating']
        result.append(schemas.MatchWithReviewCount(**match_dict))
    
    return result


@router.get("/{match_id}", response_model=schemas.MatchWithReviewCount)
def get_match(match_id: int, db: Session = Depends(get_db)):
    """Get match details by ID"""
    match = crud.get_match_by_id(db, match_id)
    if not match:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Match not found"
        )
    
    stats = crud.get_match_stats(db, match.id)
    match_dict = schemas.Match.from_orm(match).dict()
    match_dict['review_count'] = stats['review_count']
    match_dict['average_rating'] = stats['average_rating']
    
    return schemas.MatchWithReviewCount(**match_dict)
