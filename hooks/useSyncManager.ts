import { useEffect } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { supabase } from '../lib/supabase';
import { useScoreEngine } from './useScoreEngine';

export function useSyncManager() {
    const syncQueue = useScoreEngine(state => state.syncQueue);

    // Online/Offline listener
    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            if (state.isConnected && state.isInternetReachable) {
                processSyncQueue();
            }
        });

        return () => unsubscribe();
    }, []);

    // Periodic forced sync
    useEffect(() => {
        const interval = setInterval(() => {
            processSyncQueue();
        }, 60000); // Check every minute

        return () => clearInterval(interval);
    }, []);

    const processSyncQueue = async () => {
        const queue = useScoreEngine.getState().offlineQueue;
        if (queue.length === 0) return;

        try {
            // Create score entries in bulk
            const { error } = await supabase
                .from('score_entries')
                .insert(queue);

            if (!error) {
                // Clear synced items from local queue state
                // (In a production app, do this per-ID to ensure partial success works)
                useScoreEngine.getState().syncQueue();
            } else {
                console.error("Failed to sync offline scoring queue", error);
            }
        } catch (err) {
            console.error("Sync error", err);
        }
    };

    return { processSyncQueue };
}
