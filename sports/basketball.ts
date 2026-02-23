import { SportConfig } from '../types/sport';

export const basketballConfig: SportConfig = {
    id: 'sport-basketball',
    name: 'Basketball',
    slug: 'basketball',
    template_type: 'team_simple',
    periods: {
        count: 4,
        label: 'Quarter',
        plural_label: 'Quarters',
        duration_minutes: 12,
        has_overtime: true,
        overtime_label: 'Overtime',
    },
    scoring_actions: [
        { id: '2pt', label: '2-Pointer', short_label: '+2', value: 2, target: 'team', category: 'score', color: '#22C55E', icon: 'basketball', requires_player: true, is_negative: false, secondary_action: null },
        { id: '3pt', label: '3-Pointer', short_label: '+3', value: 3, target: 'team', category: 'score', color: '#3B82F6', icon: 'basketball', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'ft', label: 'Free Throw', short_label: '+1', value: 1, target: 'team', category: 'score', color: '#8B5CF6', icon: 'basketball', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'foul', label: 'Foul', short_label: 'PF', value: 0, target: 'team', category: 'card', color: '#F59E0B', icon: 'whistle', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'sub', label: 'Substitution', short_label: 'SUB', value: 0, target: 'team', category: 'substitution', color: '#06B6D4', icon: 'swap-horizontal', requires_player: true, is_negative: false, secondary_action: null },
    ],
    score_display: { format: 'simple', separator: '–', show_period_scores: true },
    win_condition: 'highest_score',
    has_draws: false,
    points_for_win: 2,
    points_for_draw: 0,
    points_for_loss: 1,
    max_players: 5,
    substitutions_allowed: null
};
