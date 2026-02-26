// types/user.ts
export type UserRole = 'fan' | 'scorekeeper' | 'manager' | 'organizer' | 'admin';
export type VerificationStatus = 'unverified' | 'pending' | 'verified';

export interface Profile {
    id: string;
    username: string;
    display_name: string;
    bio?: string;
    avatar_url?: string;
    cover_url?: string;
    country_code?: string;
    city?: string;
    role: UserRole;
    verification_status: VerificationStatus;
    reputation_score: number;
    total_matches_scored: number;
    accuracy_rating: number;
    preferred_sports: string[];
    preferred_language: string;
    push_token?: string;
    is_looking_for_team: boolean;
    is_available: boolean;
    is_pro: boolean;
    pro_expires_at?: string;
    stripe_customer_id?: string;
    created_at: string;
    updated_at: string;
}

export interface Achievement {
    id: string;
    player_id: string;
    achievement_type: string;
    sport_id: string;
    value?: number;
    earned_at: string;
}

export interface PlayerCareerStats {
    player_id: string;
    sport_id: string;
    matches_played: number;
    total_score_contribution: number;
    total_wickets: number;
    total_runs: number;
    total_goals: number;
    total_assists: number;
    last_match_at: string;
}
