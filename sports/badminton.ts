import { Colors } from '../constants/colors';

export const badmintonConfig = {
    slug: 'badminton', name: 'Badminton', color: Colors.badminton, icon: 'badminton',
    template_type: 'set_based',
    periods: { count: 3, label: 'Game', target_score: 21, must_win_by: 2, max_score: 30 },
    scoring_actions: [
        { id: 'point', label: 'Point', value: 1, category: 'score', icon: 'badminton', color: Colors.badminton, target: 'team' },
        { id: 'serve_fault', label: 'Serve Fault', value: 1, category: 'foul', icon: 'close', color: '#EF4444', target: 'opponent' },
        { id: 'net_point', label: 'Net Point', value: 1, category: 'score', icon: 'badminton', color: '#22C55E', target: 'team' },
    ],
    score_display: { format: 'simple', separator: '-' },
    win_condition: 'most_sets',
};
