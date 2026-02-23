import { SportConfig } from '../types/sport';

export const waterPoloConfig: SportConfig = {
    id: 'sport-water-polo',
    name: 'Water Polo',
    slug: 'water_polo',
    template_type: 'team_simple',
    periods: {
        count: 4,
        label: 'Quarter',
        plural_label: 'Quarters',
        duration_minutes: 8,
        has_overtime: true,
        overtime_label: 'Extra Time',
        has_shootout: true,
        shootout_label: 'Penalty Shootout'
    },
    scoring_actions: [
        { id: 'goal', label: 'Goal', short_label: 'G', value: 1, target: 'team', category: 'score', color: '#22C55E', icon: 'soccer', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'ordinary_foul', label: 'Ordinary Foul', short_label: 'F', value: 0, target: 'team', category: 'event', color: '#F59E0B', icon: 'whistle', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'exclusion_foul', label: 'Exclusion Foul', short_label: 'EF', value: 0, target: 'team', category: 'penalty', color: '#EF4444', icon: 'account-remove', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'penalty_foul', label: 'Penalty Foul', short_label: 'PF', value: 0, target: 'team', category: 'penalty', color: '#8B5CF6', icon: 'alert-decagram', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'penalty_goal', label: 'Penalty Goal', short_label: 'PG', value: 1, target: 'team', category: 'score', color: '#3B82F6', icon: 'target', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'timeout', label: 'Timeout', short_label: 'TO', value: 0, target: 'team', category: 'event', color: '#94A3B8', icon: 'timer-pause', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'sub', label: 'Substitution', short_label: 'SUB', value: 0, target: 'team', category: 'substitution', color: '#06B6D4', icon: 'swap-horizontal', requires_player: true, is_negative: false, secondary_action: null },
    ],
    score_display: { format: 'simple', separator: ' - ', show_period_scores: true },
    win_condition: 'highest_score',
    has_draws: true,
    points_for_win: 2,
    points_for_draw: 1,
    points_for_loss: 0,
    max_players: 7,
    substitutions_allowed: 6
};
