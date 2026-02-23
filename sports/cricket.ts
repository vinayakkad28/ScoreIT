import { SportConfig } from '../types/sport';

export const cricketConfig: SportConfig = {
    id: 'sport-cricket',
    name: 'Cricket',
    slug: 'cricket',
    template_type: 'team_simple',
    periods: {
        count: 2,
        label: 'Innings',
        plural_label: 'Innings',
        duration_minutes: null,
        has_overtime: true,
        overtime_label: 'Super Over',
    },
    scoring_actions: [
        { id: 'run', label: 'Run', short_label: '+1', value: 1, target: 'team', category: 'score', color: '#3B82F6', icon: 'run', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'four', label: 'Four', short_label: '+4', value: 4, target: 'team', category: 'score', color: '#22C55E', icon: 'numeric-4-box', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'six', label: 'Six', short_label: '+6', value: 6, target: 'team', category: 'score', color: '#8B5CF6', icon: 'numeric-6-box', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'wicket', label: 'Wicket', short_label: 'W', value: 1, target: 'none', category: 'event', color: '#EF4444', icon: 'baseball-bat', requires_player: true, is_negative: false, secondary_action: 'player_out' },
        { id: 'wide', label: 'Wide', short_label: 'WD', value: 1, target: 'team', category: 'penalty', color: '#F59E0B', icon: 'arrow-expand-horizontal', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'no_ball', label: 'No Ball', short_label: 'NB', value: 1, target: 'team', category: 'penalty', color: '#F59E0B', icon: 'alert-circle', requires_player: false, is_negative: false, secondary_action: null },
        { id: 'leg_bye', label: 'Leg Bye', short_label: 'LB', value: 1, target: 'team', category: 'score', color: '#94A3B8', icon: 'shoe-print', requires_player: false, is_negative: false, secondary_action: null },
    ],
    score_display: { format: 'overs', separator: '/', show_period_scores: false },
    win_condition: 'highest_score',
    has_draws: true,
    points_for_win: 2,
    points_for_draw: 1,
    points_for_loss: 0,
    max_players: 11,
    substitutions_allowed: 1
};
