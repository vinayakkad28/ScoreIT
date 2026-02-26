import { SportConfig } from '../types/sport';

export const squashConfig: SportConfig = {
    id: 'sport-squash',
    name: 'Squash',
    slug: 'squash',
    template_type: 'individual_head2head',
    periods: {
        count: 5,
        label: 'Game',
        plural_label: 'Games',
        duration_minutes: undefined,
        has_overtime: false,
        overtime_label: '',
    },
    scoring_actions: [
        { id: 'point', label: 'Point', short_label: '+1', value: 1, target: 'participant', category: 'score', color: '#22C55E', icon: 'racquetball', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'stroke', label: 'Stroke', short_label: 'STR', value: 1, target: 'participant', category: 'score', color: '#3B82F6', icon: 'check-circle', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'let', label: 'Let', short_label: 'LET', value: 0, target: 'none', category: 'event', color: '#F59E0B', icon: 'refresh', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'no_let', label: 'No Let', short_label: 'NL', value: 1, target: 'opponent', category: 'score', color: '#EF4444', icon: 'close-circle', requires_player: false, is_negative: false, secondary_action: null },
    ],
    score_display: { format: 'sets', separator: ' - ', show_period_scores: true },
    win_condition: 'sets',
    has_draws: false,
    points_for_win: 1,
    points_for_draw: 0,
    points_for_loss: 0,
    max_players: 2,
    substitutions_allowed: 0
};
