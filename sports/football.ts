import { Colors } from '../constants/colors';

export const footballConfig = {
    slug: 'football', name: 'Football', color: Colors.football, icon: 'soccer',
    template_type: 'timed_halves',
    periods: { count: 2, label: 'Half', duration_minutes: 45, has_extra_time: true, has_penalties: true },
    scoring_actions: [
        { id: 'goal', label: 'Goal', value: 1, category: 'score', icon: 'soccer', color: Colors.football, target: 'team', requires_player: true },
        { id: 'own_goal', label: 'Own Goal', value: 1, category: 'score', icon: 'soccer', color: '#EF4444', target: 'opponent', requires_player: true },
        { id: 'penalty_g', label: 'Penalty Goal', value: 1, category: 'score', icon: 'soccer', color: '#7C3AED', target: 'team', requires_player: true },
        { id: 'assist', label: 'Assist', value: 0, category: 'stat', icon: 'hand-pointing-right', color: '#22C55E', target: 'team', requires_player: true },
        { id: 'yellow', label: 'Yellow Card', value: 0, category: 'card', icon: 'card', color: '#F59E0B', target: 'team', requires_player: true },
        { id: 'red', label: 'Red Card', value: 0, category: 'card', icon: 'card', color: '#EF4444', target: 'team', requires_player: true },
        { id: 'sub', label: 'Substitution', value: 0, category: 'event', icon: 'account-switch', color: '#06B6D4', target: 'team', requires_player: true },
        { id: 'corner', label: 'Corner', value: 0, category: 'stat', icon: 'flag-triangle', color: '#6B7280', target: 'team' },
        { id: 'foul', label: 'Foul', value: 0, category: 'stat', icon: 'whistle', color: '#6B7280', target: 'team', requires_player: true },
    ],
    score_display: { format: 'simple', separator: '-', show_time: true },
    win_condition: 'most_goals',
    has_draws: true,
};
