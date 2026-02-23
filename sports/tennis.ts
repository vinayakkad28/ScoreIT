import { SportConfig } from '../types/sport';

export const tennisConfig: SportConfig = {
    id: 'sport-tennis',
    name: 'Tennis',
    slug: 'tennis',
    template_type: 'individual_head2head',
    periods: {
        count: 3,
        label: 'Set',
        plural_label: 'Sets',
        duration_minutes: null,
        has_overtime: true,
        overtime_label: 'Tiebreak',
    },
    scoring_actions: [
        { id: 'point', label: 'Point', short_label: '+15', value: 1, target: 'participant', category: 'score', color: '#22C55E', icon: 'tennis-ball', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'fault', label: 'Fault', short_label: 'FLT', value: 0, target: 'none', category: 'penalty', color: '#F59E0B', icon: 'alert', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'double_fault', label: 'Double Fault', short_label: 'DF', value: 1, target: 'opponent', category: 'score', color: '#EF4444', icon: 'alert-circle', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'ace', label: 'Ace', short_label: 'ACE', value: 1, target: 'participant', category: 'score', color: '#3B82F6', icon: 'lightning-bolt', requires_player: false, is_negative: false, secondary_action: null },
    ],
    score_display: { format: 'sets', separator: ' ', show_period_scores: true },
    win_condition: 'sets',
    has_draws: false,
    points_for_win: 1,
    points_for_draw: 0,
    points_for_loss: 0,
    max_players: 2,
    substitutions_allowed: 0
};
