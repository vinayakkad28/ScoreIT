import { Colors } from '../constants/colors';

export const tableTennisConfig = {
    slug: 'table_tennis', name: 'Table Tennis', color: Colors.tabletennis, icon: 'table-tennis',
    template_type: 'set_based',
    periods: { count: 7, label: 'Game', target_score: 11, must_win_by: 2, serves_per_change: 2 },
    scoring_actions: [
        { id: 'point', label: 'Point', value: 1, category: 'score', icon: 'table-tennis', color: Colors.tabletennis, target: 'team' },
    ],
    score_display: { format: 'simple', separator: '-' },
    win_condition: 'most_sets',
};
