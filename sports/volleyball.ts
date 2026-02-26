import { Colors } from '../constants/colors';

export const volleyballConfig = {
    slug: 'volleyball', name: 'Volleyball', color: Colors.volleyball, icon: 'volleyball',
    template_type: 'set_based',
    periods: { count: 5, label: 'Set', target_score: 25, final_set_target: 15, must_win_by: 2 },
    scoring_actions: [
        { id: 'point', label: 'Point', value: 1, category: 'score', icon: 'volleyball', color: Colors.volleyball, target: 'team' },
        { id: 'ace', label: 'Ace', value: 1, category: 'score', icon: 'star', color: '#F59E0B', target: 'team', requires_player: true },
        { id: 'block', label: 'Block', value: 1, category: 'score', icon: 'shield-half-full', color: '#3B82F6', target: 'team', requires_player: true },
        { id: 'spike', label: 'Spike', value: 1, category: 'score', icon: 'lightning-bolt', color: '#EF4444', target: 'team', requires_player: true },
        { id: 'serve_error', label: 'Serve Error', value: 1, category: 'error', icon: 'close', color: '#6B7280', target: 'opponent', requires_player: true },
    ],
    score_display: { format: 'simple', separator: '-' },
    win_condition: 'most_sets',
};
