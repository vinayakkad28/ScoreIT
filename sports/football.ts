import { SportConfig } from '../types/sport';

export const footballConfig: SportConfig = {
    id: 'sport-uuid-here',
    name: 'Football',
    slug: 'football',
    template_type: 'team_simple',
    periods: {
        count: 2,
        label: 'Half',
        plural_label: 'Halves',
        duration_minutes: 45,
        has_overtime: true,
        overtime_label: 'Extra Time',
        has_shootout: true,
        shootout_label: 'Penalty Shootout'
    },
    scoring_actions: [
        { id: 'goal', label: 'Goal', short_label: 'G', value: 1, target: 'team', category: 'score', color: '#22C55E', icon: 'soccer', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'own_goal', label: 'Own Goal', short_label: 'OG', value: 1, target: 'opponent', category: 'score', color: '#F97316', icon: 'soccer', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'yellow_card', label: 'Yellow Card', short_label: 'YC', value: 0, target: 'team', category: 'card', color: '#EAB308', icon: 'card', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'red_card', label: 'Red Card', short_label: 'RC', value: 0, target: 'team', category: 'card', color: '#EF4444', icon: 'card', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'yellow_red', label: '2nd Yellow', short_label: '2Y', value: 0, target: 'team', category: 'card', color: '#F97316', icon: 'card', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'penalty_goal', label: 'Penalty Goal', short_label: 'PG', value: 1, target: 'team', category: 'score', color: '#8B5CF6', icon: 'target', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'substitution', label: 'Substitution', short_label: 'SUB', value: 0, target: 'team', category: 'substitution', color: '#06B6D4', icon: 'swap-horizontal', requires_player: true, is_negative: false, secondary_action: 'player_off' }
    ],
    score_display: { format: 'simple', separator: '–', show_period_scores: true },
    win_condition: 'highest_score',
    has_draws: true,
    points_for_win: 3,
    points_for_draw: 1,
    points_for_loss: 0,
    max_players: 11,
    substitutions_allowed: 5
};
