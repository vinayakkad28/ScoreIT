// types/sport.ts
export type TemplateType =
    | 'innings_based'
    | 'timed_halves'
    | 'set_based'
    | 'raid_based'
    | 'half_based_contact'
    | 'team_simple'
    | 'individual_head2head';

export type ActionCategory =
    | 'score'
    | 'ball'
    | 'extra'
    | 'wicket'
    | 'stat'
    | 'card'
    | 'event'
    | 'foul'
    | 'error'
    | 'penalty'
    | 'substitution';

export type TargetSide =
    | 'team'
    | 'opponent'
    | 'player'
    | 'batting'
    | 'bowling'
    | 'none'
    | 'participant';

export interface ScoringAction {
    id: string;
    label: string;
    short_label?: string;
    value: number;
    category: ActionCategory;
    icon: string;
    color: string;
    target: TargetSide;
    is_negative?: boolean;
    requires_player?: boolean;
    requires_batsman?: boolean;
    requires_bowler?: boolean;
    dismissal_types?: string[];
    secondary_action?: string | null;
}

export interface SportPeriod {
    count: number;
    label: string;
    plural_label?: string;
    overtime_label?: string;
    duration_minutes?: number;
    duration_overs?: number;
    games_per_set?: number;
    target_score?: number;
    must_win_by?: number;
    has_overtime?: boolean;
    has_extra_time?: boolean;
    has_super_over?: boolean;
    has_penalties?: boolean;
    has_tiebreak?: boolean;
    has_shootout?: boolean;
    shootout_label?: string;
}

export interface SportConfig {
    id?: string;
    slug: string;
    name: string;
    color?: string;
    icon?: string;
    template_type: TemplateType;
    periods: SportPeriod;
    scoring_actions: ScoringAction[];
    score_display: {
        format: string;
        separator: string;
        show_time?: boolean;
        show_overs?: boolean;
        show_rr?: boolean;
        show_rrr?: boolean;
        show_fouls?: boolean;
        show_period_scores?: boolean;
    };
    win_condition: string;
    has_draws?: boolean;
    has_partnerships?: boolean;
    has_fall_of_wickets?: boolean;
    has_wagon_wheel?: boolean;
    max_wickets?: number;
    points_for_win?: number;
    points_for_draw?: number;
    points_for_loss?: number;
    max_players?: number;
    substitutions_allowed?: number | null;
}

export interface ScoreEntry {
    id: string;
    event_id: string;
    action_id: string;
    action_label: string;
    action_category: ActionCategory;
    target_side: 'home' | 'away';
    player_id?: string;
    player_name?: string;
    value: number;
    is_negative: boolean;
    period: number;
    elapsed_seconds: number;
    submitted_by?: string;
    client_timestamp: string;
    synced_from_offline: boolean;
    is_corrected: boolean;
}
