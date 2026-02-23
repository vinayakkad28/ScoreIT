import { SportConfig } from '../types/sport';

export const volleyballConfig: SportConfig = {
    id: 'sport-volleyball',
    name: 'Volleyball',
    slug: 'volleyball',
    template_type: 'team_simple',
    periods: {
        count: 5,
        label: 'Set',
        plural_label: 'Sets',
        duration_minutes: null,
        has_overtime: false,
        overtime_label: '',
    },
    scoring_actions: [
        { id: 'point', label: 'Point', short_label: '+1', value: 1, target: 'team', category: 'score', color: '#3B82F6', icon: 'volleyball', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'serve_error', label: 'Serve Error', short_label: 'SE', value: 1, target: 'opponent', category: 'score', color: '#EF4444', icon: 'alert-circle', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'timeout', label: 'Timeout', short_label: 'TO', value: 0, target: 'team', category: 'event', color: '#F59E0B', icon: 'timer-pause', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'sub', label: 'Substitution', short_label: 'SUB', value: 0, target: 'team', category: 'substitution', color: '#06B6D4', icon: 'swap-horizontal', requires_player: true, is_negative: false, secondary_action: null },
    ],
    score_display: { format: 'sets', separator: ' - ', show_period_scores: true },
    win_condition: 'sets',
    has_draws: false,
    points_for_win: 3,
    points_for_draw: 0,
    points_for_loss: 0,
    max_players: 6,
    substitutions_allowed: 6
};
