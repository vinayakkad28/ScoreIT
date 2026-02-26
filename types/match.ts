// types/match.ts
export type PlanTier = 'free' | 'starter' | 'pro' | 'elite';
export type EventType = 'match' | 'league' | 'cup' | 'friendly' | 'tournament';
export type EventStatus = 'draft' | 'upcoming' | 'live' | 'paused' | 'completed' | 'cancelled';

export interface Organization {
    id: string;
    name: string;
    sport_id: string;
    owner_id: string;
    plan: PlanTier;
    stripe_subscription_id?: string;
    logo_url?: string;
    banner_url?: string;
    country_code?: string;
    city?: string;
    verified: boolean;
    follower_count: number;
}

export interface Team {
    id: string;
    name: string;
    short_name?: string;
    logo_url?: string;
    sport_id: string;
    organization_id?: string;
    country_code?: string;
    city?: string;
    follower_count: number;
    is_active: boolean;
}

export interface Event {
    id: string;
    sport_id: string;
    organization_id?: string;
    title?: string;
    type: EventType;
    status: EventStatus;
    home_team_id?: string;
    away_team_id?: string;
    home_score: number;
    away_score: number;
    score_detail?: Record<string, any>;
    current_period: number;
    elapsed_seconds: number;
    venue?: string;
    start_time?: string;
    end_time?: string;
    is_public: boolean;
    follower_count: number;
    view_count: number;
    created_by: string;
}
