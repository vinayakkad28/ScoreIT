import { Colors } from '../constants/colors';

export const futsalConfig = {
    slug: 'futsal', name: 'Futsal', color: Colors.futsal, icon: 'soccer',
    template_type: 'timed_halves',
    periods: { count: 2, label: 'Half', duration_minutes: 20 },
    scoring_actions: [
        { id: 'goal', label: 'Goal', value: 1, category: 'score', icon: 'soccer', color: Colors.futsal, target: 'team', requires_player: true },
        { id: 'own_goal', label: 'Own Goal', value: 1, category: 'score', icon: 'soccer', color: '#EF4444', target: 'opponent', requires_player: true },
        { id: 'penalty_goal', label: 'Penalty Goal', value: 1, category: 'score', icon: 'soccer', color: '#8B5CF6', target: 'team', requires_player: true },
        { id: 'yellow_card', label: 'Yellow Card', value: 0, category: 'card', icon: 'card', color: '#F59E0B', target: 'team', requires_player: true },
        { id: 'red_card', label: 'Red Card', value: 0, category: 'card', icon: 'card', color: '#EF4444', target: 'team', requires_player: true },
        { id: 'foul', label: 'Foul', value: 0, category: 'foul', icon: 'whistle', color: '#6B7280', target: 'team', requires_player: true },
        { id: 'corner', label: 'Corner', value: 0, category: 'stat', icon: 'flag-triangle', color: '#3B82F6', target: 'team' },
        { id: 'substitute', label: 'Substitute', value: 0, category: 'event', icon: 'account-switch', color: '#06B6D4', target: 'team', requires_player: true },
    ],
    score_display: { format: 'simple', separator: '-', show_time: true },
    win_condition: 'most_goals',
};
