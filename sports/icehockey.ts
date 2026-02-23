import { SportConfig } from '../types/sport';

export const icehockeyConfig: SportConfig = {
    id: 'sport-icehockey',
    name: 'Ice Hockey',
    slug: 'icehockey',
    template_type: 'team_simple',
    periods: {
        count: 3,
        label: 'Period',
        plural_label: 'Periods',
        duration_minutes: 20,
        has_overtime: true,
        overtime_label: 'Overtime',
        has_shootout: true,
        shootout_label: 'Shootout'
    },
    scoring_actions: [
        { id: 'goal', label: 'Goal', short_label: 'G', value: 1, target: 'team', category: 'score', color: '#22C55E', icon: 'hockey-puck', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'pp_goal', label: 'PP Goal', short_label: 'PPG', value: 1, target: 'team', category: 'score', color: '#3B82F6', icon: 'hockey-sticks', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'sh_goal', label: 'SH Goal', short_label: 'SHG', value: 1, target: 'team', category: 'score', color: '#8B5CF6', icon: 'shield-half-full', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'minor_penalty', label: 'Minor (2m)', short_label: '2m', value: 0, target: 'team', category: 'penalty', color: '#F59E0B', icon: 'whistle', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'major_penalty', label: 'Major (5m)', short_label: '5m', value: 0, target: 'team', category: 'penalty', color: '#EF4444', icon: 'whistle', requires_player: true, is_negative: false, secondary_action: null },
        { id: 'misconduct', label: 'Misconduct', short_label: '10m', value: 0, target: 'team', category: 'penalty', color: '#991B1B', icon: 'alert', requires_player: true, is_negative: false, secondary_action: null },
    ],
    score_display: { format: 'simple', separator: ' - ', show_period_scores: true },
    win_condition: 'highest_score',
    has_draws: true,
    points_for_win: 2,
    points_for_draw: 1,
    points_for_loss: 0,
    max_players: 6,
    substitutions_allowed: null
};
