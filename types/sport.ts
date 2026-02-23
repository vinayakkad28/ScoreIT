export interface ScoringAction {
    id: string;
    label: string;
    short_label: string;
    value: number;
    target: 'home' | 'away' | 'participant' | 'none' | 'team' | 'opponent'; // Added team/opponent for flexibility
    category: 'score' | 'card' | 'substitution' | 'event' | 'penalty';
    color: string;
    icon: string;
    requires_player: boolean;
    is_negative: boolean;
    secondary_action: string | null;
}

export interface SportConfig {
    id: string;
    name: string;
    slug: string;
    template_type: 'team_simple' | 'team_complex' | 'individual_head2head' | 'timed_measured' | 'multi_stage';
    periods: {
        count: number;
        label: string;
        plural_label?: string;
        duration_minutes: number | null;
        has_overtime: boolean;
        overtime_label: string;
        has_shootout?: boolean;
        shootout_label?: string;
    };
    scoring_actions: ScoringAction[];
    score_display: {
        format: 'simple' | 'sets' | 'overs' | 'rounds' | 'time';
        separator: string;
        show_period_scores?: boolean;
    };
    win_condition: 'highest_score' | 'sets' | 'time' | 'judge' | 'judge_rounds';
    has_draws: boolean;
    points_for_win?: number;
    points_for_draw?: number;
    points_for_loss?: number;
    max_players: number | null;
    substitutions_allowed: number | null;
}
