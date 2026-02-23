import { SportConfig } from '../types/sport';

export const americanFootballConfig: SportConfig = {
    id: 'sport-american-football',
    name: 'American Football',
    slug: 'american_football',
    template_type: 'team_simple',
    periods: {
        count: 4,
        label: 'Quarter',
        plural_label: 'Quarters',
        duration_minutes: 15,
        has_overtime: true,
        overtime_label: 'Overtime',
    },
    scoring_actions: [
        { id: 'touchdown', label: 'Touchdown', short_label: 'TD', value: 6, target: 'team', category: 'score', color: '#22C55E', icon: 'football', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'extra_point', label: 'Extra Point', short_label: 'PAT', value: 1, target: 'team', category: 'score', color: '#3B82F6', icon: 'goal', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'two_point', label: 'Two Point', short_label: '2PT', value: 2, target: 'team', category: 'score', color: '#8B5CF6', icon: 'numeric-2', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'field_goal', label: 'Field Goal', short_label: 'FG', value: 3, target: 'team', category: 'score', color: '#06B6D4', icon: 'target', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'safety', label: 'Safety', short_label: 'SAF', value: 2, target: 'team', category: 'score', color: '#EF4444', icon: 'shield-alert', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'timeout', label: 'Timeout', short_label: 'TO', value: 0, target: 'team', category: 'event', color: '#F59E0B', icon: 'timer-pause', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'penalty', label: 'Penalty', short_label: 'PEN', value: 0, target: 'team', category: 'penalty', color: '#EAB308', icon: 'flag', requires_player: false, is_negative: false, secondary_action: null },
    ],
    score_display: { format: 'simple', separator: ' - ', show_period_scores: true },
    win_condition: 'highest_score',
    has_draws: true,
    points_for_win: 1,
    points_for_draw: 0,
    points_for_loss: 0,
    max_players: 11,
    substitutions_allowed: null
};
