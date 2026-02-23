import { SportConfig } from '../types/sport';

export const badmintonConfig: SportConfig = {
    id: 'sport-badminton',
    name: 'Badminton',
    slug: 'badminton',
    template_type: 'individual_head2head',
    periods: {
        count: 3,
        label: 'Game',
        plural_label: 'Games',
        duration_minutes: null,
        has_overtime: false,
        overtime_label: '',
    },
    scoring_actions: [
        { id: 'point', label: 'Point', short_label: '+1', value: 1, target: 'participant', category: 'score', color: '#22C55E', icon: 'badminton', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'fault', label: 'Fault', short_label: 'FLT', value: 1, target: 'opponent', category: 'score', color: '#EF4444', icon: 'alert-circle', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'challenge', label: 'Challenge', short_label: 'CHL', value: 0, target: 'participant', category: 'event', color: '#F59E0B', icon: 'eye-check', requires_player: false, is_negative: false, secondary_action: null },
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
