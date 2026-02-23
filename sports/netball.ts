import { SportConfig } from '../types/sport';

export const netballConfig: SportConfig = {
    id: 'sport-netball',
    name: 'Netball',
    slug: 'netball',
    template_type: 'team_simple',
    periods: {
        count: 4,
        label: 'Quarter',
        plural_label: 'Quarters',
        duration_minutes: 15,
        has_overtime: true,
        overtime_label: 'Extra Time',
    },
    scoring_actions: [
        { id: 'goal', label: 'Goal', short_label: 'G', value: 1, target: 'team', category: 'score', color: '#22C55E', icon: 'basketball', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'miss', label: 'Miss', short_label: 'M', value: 0, target: 'team', category: 'event', color: '#EF4444', icon: 'close', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'contact', label: 'Contact', short_label: 'CON', value: 0, target: 'team', category: 'penalty', color: '#F59E0B', icon: 'account-alert', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'obstruction', label: 'Obstruction', short_label: 'OBS', value: 0, target: 'team', category: 'penalty', color: '#F59E0B', icon: 'hand-back-right', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'sub', label: 'Substitution', short_label: 'SUB', value: 0, target: 'team', category: 'substitution', color: '#06B6D4', icon: 'swap-horizontal', requires_player: true, is_negative: false, secondary_action: null },
    ],
    score_display: { format: 'simple', separator: ' - ', show_period_scores: true },
    win_condition: 'highest_score',
    has_draws: true,
    points_for_win: 2,
    points_for_draw: 1,
    points_for_loss: 0,
    max_players: 7,
    substitutions_allowed: 5
};
