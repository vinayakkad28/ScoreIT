import { SportConfig } from '../types/sport';

export const baseballConfig: SportConfig = {
    id: 'sport-baseball',
    name: 'Baseball',
    slug: 'baseball',
    template_type: 'team_simple',
    periods: {
        count: 9,
        label: 'Inning',
        plural_label: 'Innings',
        duration_minutes: undefined,
        has_overtime: true,
        overtime_label: 'Extra Inning',
    },
    scoring_actions: [
        { id: 'run', label: 'Run', short_label: '+1', value: 1, target: 'team', category: 'score', color: '#3B82F6', icon: 'baseball', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'home_run', label: 'Home Run', short_label: 'HR', value: 1, target: 'team', category: 'score', color: '#22C55E', icon: 'baseball-bat', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'out', label: 'Out', short_label: 'OUT', value: 0, target: 'none', category: 'event', color: '#EF4444', icon: 'close-circle', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'strikeout', label: 'Strikeout', short_label: 'K', value: 0, target: 'none', category: 'event', color: '#F59E0B', icon: 'alpha-k-box', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'walk', label: 'Walk', short_label: 'BB', value: 0, target: 'none', category: 'event', color: '#94A3B8', icon: 'walk', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'error', label: 'Error', short_label: 'E', value: 0, target: 'opponent', category: 'event', color: '#EF4444', icon: 'alert', requires_player: true, is_negative: false, secondary_action: null },
    ],
    score_display: { format: 'simple', separator: ' - ', show_period_scores: false },
    win_condition: 'highest_score',
    has_draws: false,
    points_for_win: 1,
    points_for_draw: 0,
    points_for_loss: 0,
    max_players: 9,
    substitutions_allowed: null // Unrestricted in some formats, but usually changes are permanent
};
