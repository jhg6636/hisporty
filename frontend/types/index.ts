export interface Team {
    id: number;
    name: string;
    logo_url: string | null;
}

export interface User {
    id: number;
    email: string;
    nickname: string;
    is_active: boolean;
    team_id: number;
    team: Team;
    created_at: string;
}

export interface Match {
    id: number;
    match_date: string;
    stadium: string;
    status: string;
    home_team_id: number;
    away_team_id: number;
    home_score: number;
    away_score: number;
    home_team: Team;
    away_team: Team;
}

export interface MatchWithReviewCount extends Match {
    review_count: number;
    average_rating: number | null;
}

export interface Review {
    id: number;
    rating: number;
    comment: string;
    viewing_location: string;
    with_who: string | null;
    author_id: number;
    match_id: number;
    created_at: string;
    author: User;
    likes_count: number;
}

export interface AuthToken {
    access_token: string;
    token_type: string;
}
