import { Colors } from '../constants/colors';

export const rugbyConfig = {
    slug: 'rugby', name: 'Rugby Union', color: Colors.rugby, icon: 'rugby',
    template_type: 'half_based_contact',
    periods: { count: 2, label: 'Half', duration_minutes: 40 },
    scoring_actions: [
        { id: 'try', label: 'Try', value: 5, category: 'score', icon: 'rugby', color: Colors.rugby, target: 'team', requires_player: true },
        { id: 'conversion', label: 'Conversion', value: 2, category: 'score', icon: 'check', color: '#22C55E', target: 'team', requires_player: true },
        { id: 'penalty_goal', label: 'Penalty Goal', value: 3, category: 'score', icon: 'bullseye-arrow', color: '#3B82F6', target: 'team', requires_player: true },
        { id: 'drop_goal', label: 'Drop Goal', value: 3, category: 'score', icon: 'shoe-print', color: '#8B5CF6', target: 'team', requires_player: true },
        { id: 'yellow_card', label: 'Yellow Card', value: 0, category: 'card', icon: 'card', color: '#F59E0B', target: 'team', requires_player: true },
        { id: 'red_card', label: 'Red Card', value: 0, category: 'card', icon: 'card', color: '#EF4444', target: 'team', requires_player: true },
        { id: 'substitute', label: 'Substitute', value: 0, category: 'event', icon: 'account-switch', color: '#6B7280', target: 'team', requires_player: true },
    ],
    score_display: { format: 'simple', separator: '-', show_time: true },
    win_condition: 'most_points',
};
