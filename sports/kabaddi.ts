import { Colors } from '../constants/colors';

export const kabaddiConfig = {
    slug: 'kabaddi', name: 'Kabaddi', color: Colors.kabaddi, icon: 'kabaddi',
    template_type: 'raid_based',
    periods: { count: 2, label: 'Half', duration_minutes: 20 },
    scoring_actions: [
        { id: 'raid_point', label: 'Raid Point', value: 1, category: 'score', icon: 'run-fast', color: Colors.kabaddi, target: 'team', requires_player: true },
        { id: 'tackle_point', label: 'Tackle Point', value: 1, category: 'score', icon: 'shield', color: '#3B82F6', target: 'team', requires_player: true },
        { id: 'bonus_point', label: 'Bonus Point', value: 1, category: 'score', icon: 'plus-circle', color: '#22C55E', target: 'team', requires_player: true },
        { id: 'super_raid', label: 'Super Raid', value: 3, category: 'score', icon: 'star', color: '#F59E0B', target: 'team', requires_player: true },
        { id: 'all_out', label: 'All Out', value: 2, category: 'score', icon: 'alert', color: '#EF4444', target: 'team' },
    ],
    score_display: { format: 'simple', separator: '-', show_time: true },
    win_condition: 'most_points',
};
