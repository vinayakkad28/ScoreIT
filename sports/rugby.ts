import { SportConfig } from '../types/sport';

export const rugbyConfig: SportConfig = {
    id: 'sport-rugby',
    name: 'Rugby Union',
    slug: 'rugby_union',
    template_type: 'team_simple',
    periods: {
        count: 2,
        label: 'Half',
        plural_label: 'Halves',
        duration_minutes: 40,
        has_overtime: true,
        overtime_label: 'Extra Time',
    },
    scoring_actions: [
        { id: 'try', label: 'Try', short_label: 'TRY', value: 5, target: 'team', category: 'score', color: '#22C55E', icon: 'rugby', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'conversion', label: 'Conversion', short_label: 'CON', value: 2, target: 'team', category: 'score', color: '#3B82F6', icon: 'goal', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'penalty', label: 'Penalty Goal', short_label: 'PEN', value: 3, target: 'team', category: 'score', color: '#8B5CF6', icon: 'target', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'drop_goal', label: 'Drop Goal', short_label: 'DG', value: 3, target: 'team', category: 'score', color: '#06B6D4', icon: 'football-helmet', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'yellow_card', label: 'Yellow Card', short_label: 'YC', value: 0, target: 'team', category: 'card', color: '#EAB308', icon: 'card', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'red_card', label: 'Red Card', short_label: 'RC', value: 0, target: 'team', category: 'card', color: '#EF4444', icon: 'card', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'sub', label: 'Substitution', short_label: 'SUB', value: 0, target: 'team', category: 'substitution', color: '#94A3B8', icon: 'swap-horizontal', requires_player: true, is_negative: false, secondary_action: null },
    ],
    score_display: { format: 'simple', separator: ' - ', show_period_scores: false },
    win_condition: 'highest_score',
    has_draws: true,
    points_for_win: 4,
    points_for_draw: 2,
    points_for_loss: 0,
    max_players: 15,
    substitutions_allowed: 8
};
