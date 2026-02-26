import { Colors } from '../constants/colors';

export const basketballConfig = {
    slug: 'basketball', name: 'Basketball', color: Colors.basketball, icon: 'basketball',
    template_type: 'timed_halves',
    periods: { count: 4, label: 'Quarter', duration_minutes: 10, has_overtime: true, overtime_duration: 5 },
    scoring_actions: [
        { id: 'pt1', label: 'Free Throw', value: 1, category: 'score', icon: 'basketball', color: Colors.basketball, target: 'team', requires_player: true },
        { id: 'pt2', label: '2 Pointer', value: 2, category: 'score', icon: 'basketball', color: Colors.basketball, target: 'team', requires_player: true },
        { id: 'pt3', label: '3 Pointer', value: 3, category: 'score', icon: 'basketball', color: '#EA580C', target: 'team', requires_player: true },
        { id: 'reb', label: 'Rebound', value: 0, category: 'stat', icon: 'arrow-up-bold', color: '#22C55E', target: 'team', requires_player: true },
        { id: 'ast', label: 'Assist', value: 0, category: 'stat', icon: 'hand-pointing-right', color: '#3B82F6', target: 'team', requires_player: true },
        { id: 'stl', label: 'Steal', value: 0, category: 'stat', icon: 'run-fast', color: '#A78BFA', target: 'team', requires_player: true },
        { id: 'blk', label: 'Block', value: 0, category: 'stat', icon: 'hand-back-left', color: '#06B6D4', target: 'team', requires_player: true },
        { id: 'foul', label: 'Foul', value: 0, category: 'foul', icon: 'whistle', color: '#F59E0B', target: 'team', requires_player: true },
        { id: 'to', label: 'Turnover', value: 0, category: 'stat', icon: 'arrow-u-right-bottom', color: '#EF4444', target: 'team', requires_player: true },
    ],
    score_display: { format: 'simple', separator: '-', show_time: true, show_fouls: true },
    win_condition: 'most_points',
};
