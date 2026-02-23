import { SportConfig } from '../types/sport';

export const tableTennisConfig: SportConfig = {
    id: 'sport-table-tennis',
    name: 'Table Tennis',
    slug: 'table_tennis',
    template_type: 'individual_head2head',
    periods: {
        count: 7, // Best of 5 or Best of 7 commonly
        label: 'Game',
        plural_label: 'Games',
        duration_minutes: null,
        has_overtime: false,
        overtime_label: '',
    },
    scoring_actions: [
        { id: 'point', label: 'Point', short_label: '+1', value: 1, target: 'participant', category: 'score', color: '#22C55E', icon: 'table-tennis', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'fault', label: 'Fault', short_label: 'FLT', value: 1, target: 'opponent', category: 'score', color: '#EF4444', icon: 'alert', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'let', label: 'Let', short_label: 'LET', value: 0, target: 'none', category: 'event', color: '#94A3B8', icon: 'refresh', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'timeout', label: 'Timeout', short_label: 'TO', value: 0, target: 'participant', category: 'event', color: '#F59E0B', icon: 'timer-pause', requires_player: false, is_negative: false, secondary_action: null },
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
