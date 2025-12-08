from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional

import crud
import schemas
from database import get_db
from routers.auth import get_current_user

router = APIRouter(prefix="/api/reviews", tags=["reviews"])


@router.get("/", response_model=List[schemas.Review])
def get_reviews(
    match_id: Optional[int] = Query(None, description="Filter by match ID"),
    user_id: Optional[int] = Query(None, description="Filter by user ID"),
    db: Session = Depends(get_db)
):
    """Get reviews with optional filters"""
    if match_id:
        reviews = crud.get_reviews_by_match(db, match_id)
    elif user_id:
        reviews = crud.get_reviews_by_user(db, user_id)
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Must provide either match_id or user_id"
        )
    
    # Add likes count to each review
    result = []
    for review in reviews:
        review_dict = schemas.Review.from_orm(review).dict()
        review_dict['likes_count'] = len(review.likes)
        result.append(schemas.Review(**review_dict))
    
    return result


@router.post("/", response_model=schemas.Review, status_code=status.HTTP_201_CREATED)
def create_review(
    review: schemas.ReviewCreate,
    current_user: schemas.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new review (requires authentication)"""
    # Check if match exists
    match = crud.get_match_by_id(db, review.match_id)
    if not match:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Match not found"
        )
    
    db_review = crud.create_review(db, review, current_user.id)
    review_dict = schemas.Review.from_orm(db_review).dict()
    review_dict['likes_count'] = 0
    
    return schemas.Review(**review_dict)


@router.delete("/{review_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_review(
    review_id: int,
    current_user: schemas.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a review (requires authentication and ownership)"""
    # Get the review
    review = db.query(crud.models.Review).filter(crud.models.Review.id == review_id).first()
    
    if not review:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Review not found"
        )
    
    # Check ownership
    if review.author_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this review"
        )
    
    crud.delete_review(db, review_id)
    return None
