import { Colors } from '../constants/colors';

export const tennisConfig = {
    slug: 'tennis', name: 'Tennis', color: Colors.tennis, icon: 'tennis',
    template_type: 'set_based',
    periods: { count: 3, label: 'Set', games_per_set: 6, has_tiebreak: true },
    scoring_actions: [
        { id: 'ace', label: 'Ace', value: 1, category: 'score', icon: 'tennis', color: Colors.tennis, target: 'player' },
        { id: 'double_fault', label: 'Double Fault', value: 1, category: 'foul', icon: 'close', color: '#EF4444', target: 'opponent' },
        { id: 'winner', label: 'Winner', value: 1, category: 'score', icon: 'check', color: Colors.tennis, target: 'player' },
        { id: 'unforced_error', label: 'Unforced Error', value: 1, category: 'error', icon: 'alert', color: '#F59E0B', target: 'opponent' },
        { id: 'forced_error', label: 'Forced Error', value: 1, category: 'error', icon: 'alert-circle', color: '#F59E0B', target: 'opponent' },
    ],
    score_display: { format: 'tennis', separator: '-' },
    win_condition: 'most_sets',
};
