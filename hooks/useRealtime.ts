// hooks/useRealtime.ts
import { useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useScoreEngine } from '../stores/scoreEngine';
import { useQueryClient } from '@tanstack/react-query';

export function useRealtime(matchId?: string) {
    const queryClient = useQueryClient();
    const { activeMatchId } = useScoreEngine();

    useEffect(() => {
        if (!matchId) return;

        // Listen to changes on the specific match in events table
        const eventSubscription = supabase
            .channel(`public:events:id=eq.${matchId}`)
            .on(
                'postgres_changes',
                {
                    event: 'UPDATE',
                    schema: 'public',
                    table: 'events',
                    filter: `id=eq.${matchId}`,
                },
                (_payload: unknown) => {
                    // If we are currently scoring this match, we MIGHT not want to overwrite our local state
                    // aggressively if we have pending logs. For viewers, we definitely want to update.
                    if (activeMatchId !== matchId) {
                        queryClient.invalidateQueries({ queryKey: ['match', matchId] });
                    }
                }
            )
            .subscribe();

        // Listen to strictly new score entries if we are watching
        const scoreLogSubscription = supabase
            .channel(`public:score_entries:event_id=eq.${matchId}`)
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'score_entries',
                    filter: `event_id=eq.${matchId}`,
                },
                (_payload: unknown) => {
                    if (activeMatchId !== matchId) {
                        queryClient.invalidateQueries({ queryKey: ['match_logs', matchId] });
                    }
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(eventSubscription);
            supabase.removeChannel(scoreLogSubscription);
        };
    }, [matchId, activeMatchId, queryClient]);
}
