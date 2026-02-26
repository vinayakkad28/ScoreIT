// stores/scoreEngine.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScoreEntry, SportConfig, ActionCategory } from '../types';
import { supabase } from '../lib/supabase';
import * as Crypto from 'expo-crypto';

interface ScoreEngineState {
    activeMatchId: string | null;
    sportConfig: SportConfig | null;
    homeScore: number;
    awayScore: number;
    currentPeriod: number;
    elapsedSeconds: number;
    scoreLog: ScoreEntry[];
    unsyncedLogs: ScoreEntry[];

    // Actions
    initMatch: (matchId: string, config: SportConfig) => void;
    recordAction: (actionId: string, targetSide: 'home' | 'away', playerId?: string) => void;
    undoLastAction: () => void;
    syncOfflineLogs: () => Promise<void>;
    clearMatch: () => void;
}

export const useScoreEngine = create<ScoreEngineState>()(
    persist(
        (set, get) => ({
            activeMatchId: null,
            sportConfig: null,
            homeScore: 0,
            awayScore: 0,
            currentPeriod: 1,
            elapsedSeconds: 0,
            scoreLog: [],
            unsyncedLogs: [],

            initMatch: (matchId, config) => set({
                activeMatchId: matchId,
                sportConfig: config,
                homeScore: 0,
                awayScore: 0,
                currentPeriod: 1,
                elapsedSeconds: 0,
                scoreLog: [],
                unsyncedLogs: [],
            }),

            recordAction: (actionId, targetSide, playerId) => {
                const state = get();
                if (!state.activeMatchId || !state.sportConfig) return;

                const actionDef = state.sportConfig.scoring_actions.find(a => a.id === actionId);
                if (!actionDef) return;

                const newEntry: ScoreEntry = {
                    id: Crypto.randomUUID(),
                    event_id: state.activeMatchId,
                    action_id: actionId,
                    action_label: actionDef.label,
                    action_category: actionDef.category,
                    target_side: targetSide,
                    player_id: playerId,
                    value: actionDef.value,
                    is_negative: false, // Could be true for penalty deductions etc
                    period: state.currentPeriod,
                    elapsed_seconds: state.elapsedSeconds,
                    client_timestamp: new Date().toISOString(),
                    synced_from_offline: false,
                    is_corrected: false,
                };

                const scoreDelta = newEntry.is_negative ? -newEntry.value : newEntry.value;
                const isHome = targetSide === 'home';

                set((prev) => ({
                    homeScore: isHome && actionDef.category === 'score' ? prev.homeScore + scoreDelta : prev.homeScore,
                    awayScore: !isHome && actionDef.category === 'score' ? prev.awayScore + scoreDelta : prev.awayScore,
                    scoreLog: [...prev.scoreLog, newEntry],
                    unsyncedLogs: [...prev.unsyncedLogs, newEntry],
                }));

                // Try to sync immediately
                get().syncOfflineLogs();
            },

            undoLastAction: () => {
                const state = get();
                if (state.scoreLog.length === 0) return;

                const lastEntry = state.scoreLog[state.scoreLog.length - 1];

                // Mark as corrected for the backend
                const correctionEntry = { ...lastEntry, id: Crypto.randomUUID(), is_corrected: true };

                const scoreDelta = lastEntry.is_negative ? lastEntry.value : -lastEntry.value; // Reverse the change
                const isHome = lastEntry.target_side === 'home';
                const isScore = lastEntry.action_category === 'score';

                set((prev) => ({
                    homeScore: isHome && isScore ? Math.max(0, prev.homeScore + scoreDelta) : prev.homeScore,
                    awayScore: !isHome && isScore ? Math.max(0, prev.awayScore + scoreDelta) : prev.awayScore,
                    scoreLog: prev.scoreLog.slice(0, -1),
                    // We queue the correction to negate it on the server
                    unsyncedLogs: [...prev.unsyncedLogs, correctionEntry],
                }));

                get().syncOfflineLogs();
            },

            syncOfflineLogs: async () => {
                const state = get();
                if (state.unsyncedLogs.length === 0) return;

                try {
                    // Attempt to insert records via Supabase RPC or direct insert
                    const { error } = await supabase.from('score_entries').insert(
                        state.unsyncedLogs.map(log => ({
                            ...log,
                            synced_from_offline: true // Mark as delayed sync if it was in queue
                        }))
                    );

                    if (!error) {
                        // Update match score in DB
                        await supabase.from('events').update({
                            home_score: state.homeScore,
                            away_score: state.awayScore,
                            current_period: state.currentPeriod,
                            elapsed_seconds: state.elapsedSeconds
                        }).eq('id', state.activeMatchId);

                        // Clear queue on success
                        set({ unsyncedLogs: [] });
                    } else {
                        console.error('Sync failed:', error);
                    }
                } catch (err) {
                    // If network fails, leave in unsyncedLogs
                    console.log('Network unavailable, will sync later.', err);
                }
            },

            clearMatch: () => set({
                activeMatchId: null,
                sportConfig: null,
                homeScore: 0,
                awayScore: 0,
                scoreLog: [],
                unsyncedLogs: []
            })
        }),
        {
            name: 'scorewise-score-engine',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);
