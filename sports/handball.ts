import { SportConfig } from '../types/sport';

export const handballConfig: SportConfig = {
    id: 'sport-handball',
    name: 'Handball',
    slug: 'handball',
    template_type: 'team_simple',
    periods: {
        count: 2,
        label: 'Half',
        plural_label: 'Halves',
        duration_minutes: 30,
        has_overtime: true,
        overtime_label: 'Extra Time',
        has_shootout: true,
        shootout_label: '7m Shootout'
    },
    scoring_actions: [
        { id: 'goal', label: 'Goal', short_label: 'G', value: 1, target: 'team', category: 'score', color: '#22C55E', icon: 'soccer', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'penalty_goal', label: '7m Goal', short_label: '7m', value: 1, target: 'team', category: 'score', color: '#3B82F6', icon: 'target', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'yellow_card', label: 'Warning', short_label: 'YC', value: 0, target: 'team', category: 'card', color: '#EAB308', icon: 'card', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'two_min_suspension', label: '2 Min Suspension', short_label: '2M', value: 0, target: 'team', category: 'penalty', color: '#F59E0B', icon: 'timer-sand', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'red_card', label: 'Disqualification', short_label: 'RC', value: 0, target: 'team', category: 'card', color: '#EF4444', icon: 'card', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'blue_card', label: 'Blue Card', short_label: 'BC', value: 0, target: 'team', category: 'card', color: '#06B6D4', icon: 'card', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'timeout', label: 'Timeout', short_label: 'TO', value: 0, target: 'team', category: 'event', color: '#94A3B8', icon: 'timer-pause', requires_player: false, is_negative: false, secondary_action: null },
    ],
    score_display: { format: 'simple', separator: ' - ', show_period_scores: false },
    win_condition: 'highest_score',
    has_draws: true,
    points_for_win: 2,
    points_for_draw: 1,
    points_for_loss: 0,
    max_players: 7,
    substitutions_allowed: null
};
