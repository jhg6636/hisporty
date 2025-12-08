from datetime import date, timedelta
from sqlalchemy.orm import Session

import models
import schemas
from database import SessionLocal, engine

# KBO team data with logos
KBO_TEAMS = [
    {"name": "LG 트윈스", "logo_url": "https://www.koreabaseball.com/resources/images/game/emblem/emblem_LG.png"},
    {"name": "KT 위즈", "logo_url": "https://www.koreabaseball.com/resources/images/game/emblem/emblem_KT.png"},
    {"name": "SSG 랜더스", "logo_url": "https://www.koreabaseball.com/resources/images/game/emblem/emblem_SK.png"},
    {"name": "NC 다이노스", "logo_url": "https://www.koreabaseball.com/resources/images/game/emblem/emblem_NC.png"},
    {"name": "두산 베어스", "logo_url": "https://www.koreabaseball.com/resources/images/game/emblem/emblem_OB.png"},
    {"name": "KIA 타이거즈", "logo_url": "https://www.koreabaseball.com/resources/images/game/emblem/emblem_HT.png"},
    {"name": "롯데 자이언츠", "logo_url": "https://www.koreabaseball.com/resources/images/game/emblem/emblem_LT.png"},
    {"name": "삼성 라이온즈", "logo_url": "https://www.koreabaseball.com/resources/images/game/emblem/emblem_SS.png"},
    {"name": "한화 이글스", "logo_url": "https://www.koreabaseball.com/resources/images/game/emblem/emblem_HH.png"},
    {"name": "키움 히어로즈", "logo_url": "https://www.koreabaseball.com/resources/images/game/emblem/emblem_WO.png"},
]

# Mock match data for demonstration
def generate_mock_matches(teams: list):
    """Generate sample match data"""
    matches = []
    today = date.today()
    
    # Generate matches for the past 2 weeks and next 2 weeks
    for days_offset in range(-14, 15):
        match_date = today + timedelta(days=days_offset)
        
        # Skip some days randomly for variety
        if days_offset % 3 == 2:
            continue
        
        # Create 2-3 matches per day
        num_matches = 2 if days_offset % 2 == 0 else 3
        
        for i in range(num_matches):
            home_idx = (i * 2) % len(teams)
            away_idx = (i * 2 + 1) % len(teams)
            
            # Determine if match is in the past (completed) or future (scheduled)
            if days_offset < 0:
                status = "Final"
                home_score = (i * 3 + days_offset) % 10
                away_score = (i * 2 - days_offset) % 10
            else:
                status = "Scheduled"
                home_score = 0
                away_score = 0
            
            stadiums = ["잠실야구장", "수원KT위즈파크", "인천SSG랜더스필드", "창원NC파크", 
                       "광주-기아챔피언스필드", "사직야구장", "대구삼성라이온즈파크", "대전한화생명이글스파크", "고척스카이돔"]
            stadium = stadiums[home_idx % len(stadiums)]
            
            matches.append({
                "match_date": match_date,
                "stadium": stadium,
                "status": status,
                "home_team_id": teams[home_idx].id,
                "away_team_id": teams[away_idx].id,
                "home_score": home_score,
                "away_score": away_score
            })
    
    return matches


def seed_database():
    """Seed the database with initial data"""
    db = SessionLocal()
    
    try:
        # Create tables
        models.Base.metadata.create_all(bind=engine)
        
        # Check if teams already exist
        existing_teams = db.query(models.Team).count()
        if existing_teams > 0:
            print("Database already seeded. Skipping...")
            return
        
        # Seed teams
        print("Seeding KBO teams...")
        teams = []
        for team_data in KBO_TEAMS:
            team = models.Team(**team_data)
            db.add(team)
            teams.append(team)
        
        db.commit()
        
        # Refresh to get IDs
        for team in teams:
            db.refresh(team)
        
        # Seed matches
        print("Seeding match data...")
        matches_data = generate_mock_matches(teams)
        for match_data in matches_data:
            match = models.Match(**match_data)
            db.add(match)
        
        db.commit()
        
        print(f"✅ Successfully seeded {len(teams)} teams and {len(matches_data)} matches!")
        
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()
