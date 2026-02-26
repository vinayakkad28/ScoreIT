export type Database = {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string;
                    username: string;
                    display_name: string | null;
                    avatar_url: string | null;
                    bio: string | null;
                    role: 'fan' | 'scorekeeper' | 'manager' | 'organizer' | 'admin';
                    preferred_sports: string[];
                    city: string | null;
                    country: string | null;
                    push_token: string | null;
                    is_pro: boolean;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id: string;
                    username: string;
                    display_name?: string | null;
                    avatar_url?: string | null;
                    bio?: string | null;
                    role?: 'fan' | 'scorekeeper' | 'manager' | 'organizer' | 'admin';
                    preferred_sports?: string[];
                    city?: string | null;
                    country?: string | null;
                    push_token?: string | null;
                    is_pro?: boolean;
                };
                Update: {
                    username?: string;
                    display_name?: string | null;
                    avatar_url?: string | null;
                    bio?: string | null;
                    role?: 'fan' | 'scorekeeper' | 'manager' | 'organizer' | 'admin';
                    preferred_sports?: string[];
                    city?: string | null;
                    country?: string | null;
                    push_token?: string | null;
                    is_pro?: boolean;
                };
            };
            sports: {
                Row: {
                    id: string;
                    slug: string;
                    name: string;
                    icon_name: string;
                    color: string;
                    config: Record<string, unknown>;
                    created_at: string;
                };
                Insert: {
                    slug: string;
                    name: string;
                    icon_name: string;
                    color: string;
                    config: Record<string, unknown>;
                };
                Update: {
                    name?: string;
                    icon_name?: string;
                    color?: string;
                    config?: Record<string, unknown>;
                };
            };
            events: {
                Row: {
                    id: string;
                    sport_id: string;
                    home_team_id: string | null;
                    away_team_id: string | null;
                    home_score: number;
                    away_score: number;
                    status: 'draft' | 'upcoming' | 'live' | 'paused' | 'completed' | 'cancelled';
                    current_period: number;
                    elapsed_seconds: number;
                    start_time: string | null;
                    end_time: string | null;
                    created_by: string;
                    created_at: string;
                    updated_at: string;
                    sports?: { name: string; icon_name: string; color: string } | null;
                };
                Insert: {
                    sport_id: string;
                    home_team_id?: string | null;
                    away_team_id?: string | null;
                    status?: 'draft' | 'upcoming' | 'live' | 'paused' | 'completed' | 'cancelled';
                    created_by: string;
                };
                Update: {
                    home_score?: number;
                    away_score?: number;
                    status?: 'draft' | 'upcoming' | 'live' | 'paused' | 'completed' | 'cancelled';
                    current_period?: number;
                    elapsed_seconds?: number;
                    end_time?: string | null;
                };
            };
            score_entries: {
                Row: {
                    id: string;
                    event_id: string;
                    action_id: string;
                    action_label: string;
                    action_category: string;
                    target_side: 'home' | 'away';
                    player_id: string | null;
                    value: number;
                    is_negative: boolean;
                    period: number;
                    elapsed_seconds: number;
                    submitted_by: string | null;
                    client_timestamp: string;
                    synced_from_offline: boolean;
                    is_corrected: boolean;
                    created_at: string;
                };
                Insert: {
                    event_id: string;
                    action_id: string;
                    action_label: string;
                    action_category: string;
                    target_side: 'home' | 'away';
                    player_id?: string | null;
                    value: number;
                    is_negative?: boolean;
                    period: number;
                    elapsed_seconds?: number;
                    submitted_by?: string | null;
                    client_timestamp: string;
                    synced_from_offline?: boolean;
                    is_corrected?: boolean;
                };
                Update: Record<string, never>; // append-only: no updates allowed
            };
            teams: {
                Row: {
                    id: string;
                    name: string;
                    sport_id: string;
                    logo_url: string | null;
                    city: string | null;
                    created_by: string;
                    created_at: string;
                };
                Insert: {
                    name: string;
                    sport_id: string;
                    logo_url?: string | null;
                    city?: string | null;
                    created_by: string;
                };
                Update: {
                    name?: string;
                    logo_url?: string | null;
                    city?: string | null;
                };
            };
        };
        Views: Record<string, never>;
        Functions: Record<string, never>;
        Enums: Record<string, never>;
    };
};
