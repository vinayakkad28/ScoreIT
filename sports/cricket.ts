import { Colors } from '../constants/colors';

export const cricketConfig = {
    slug: 'cricket', name: 'Cricket', color: Colors.cricket, icon: 'cricket',
    template_type: 'innings_based',
    periods: { count: 2, label: 'Innings', duration_overs: 20, has_super_over: true },
    scoring_actions: [
        { id: 'run_1', label: '1 Run', value: 1, category: 'score', icon: 'cricket', color: Colors.cricket, target: 'batting', requires_batsman: true },
        { id: 'run_2', label: '2 Runs', value: 2, category: 'score', icon: 'cricket', color: Colors.cricket, target: 'batting', requires_batsman: true },
        { id: 'run_3', label: '3 Runs', value: 3, category: 'score', icon: 'cricket', color: Colors.cricket, target: 'batting', requires_batsman: true },
        { id: 'run_4', label: 'Four', value: 4, category: 'score', icon: 'cricket', color: '#16A34A', target: 'batting', requires_batsman: true },
        { id: 'run_6', label: 'Six', value: 6, category: 'score', icon: 'cricket', color: '#15803D', target: 'batting', requires_batsman: true },
        { id: 'dot', label: 'Dot Ball', value: 0, category: 'ball', icon: 'circle-outline', color: '#6B7280', target: 'batting' },
        { id: 'wide', label: 'Wide', value: 1, category: 'extra', icon: 'arrow-expand-horizontal', color: '#F59E0B', target: 'batting' },
        { id: 'noball', label: 'No Ball', value: 1, category: 'extra', icon: 'cancel', color: '#F97316', target: 'batting' },
        { id: 'bye', label: 'Bye', value: 1, category: 'extra', icon: 'run-fast', color: '#A78BFA', target: 'batting' },
        { id: 'legbye', label: 'Leg Bye', value: 1, category: 'extra', icon: 'run', color: '#A78BFA', target: 'batting' },
        { id: 'wicket', label: 'Wicket', value: 0, category: 'wicket', icon: 'cricket', color: '#EF4444', target: 'bowling', requires_bowler: true, dismissal_types: ['bowled', 'caught', 'lbw', 'run_out', 'stumped', 'hit_wicket'] },
    ],
    score_display: { format: 'runs_wickets', separator: '/', show_overs: true, show_rr: true, show_rrr: true },
    win_condition: 'most_runs',
    has_partnerships: true, has_fall_of_wickets: true, has_wagon_wheel: true,
    max_wickets: 10,
};
