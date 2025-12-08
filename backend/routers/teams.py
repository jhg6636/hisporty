from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

import crud
import schemas
from database import get_db

router = APIRouter(prefix="/api/teams", tags=["teams"])


@router.get("/", response_model=List[schemas.Team])
def get_teams(db: Session = Depends(get_db)):
    """Get all KBO teams"""
    return crud.get_teams(db)


@router.get("/{team_id}", response_model=schemas.Team)
def get_team(team_id: int, db: Session = Depends(get_db)):
    """Get team by ID"""
    team = crud.get_team_by_id(db, team_id)
    if not team:
        from fastapi import HTTPException, status
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Team not found")
    return team
