// stores/scoreEngine.ts — Single source of truth for live match scoring
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScoreEntry, SportConfig, ScoringAction } from '../types/sport';
import { supabase } from '../lib/supabase';
import * as Crypto from 'expo-crypto';

interface ScoreEngineState {
    activeMatchId: string | null;
    sportConfig: SportConfig | null;
    homeScore: number;
    awayScore: number;
    currentPeriod: number;
    elapsedSeconds: number;
    timeline: ScoreEntry[];       // full action history
    unsyncedLogs: ScoreEntry[];   // pending sync to DB

    // Actions
    initMatch: (matchId: string, config: SportConfig) => void;
    /** Alias for initMatch — lets ScoringInterface.tsx call initEngine */
    initEngine: (config: SportConfig, initialHomeScore?: number, initialAwayScore?: number, initialPeriod?: number) => void;
    /** Accepts either an action ID string or a full ScoringAction object */
    recordAction: (actionIdOrAction: string | ScoringAction, targetSide: 'home' | 'away', playerId?: string) => void;
    undoLastAction: () => void;
    nextPeriod: () => void;
    syncOfflineLogs: () => Promise<void>;
    /** Alias for syncOfflineLogs */
    syncQueue: () => Promise<void>;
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
            timeline: [],
            unsyncedLogs: [],

            initMatch: (matchId, config) => set({
                activeMatchId: matchId,
                sportConfig: config,
                homeScore: 0,
                awayScore: 0,
                currentPeriod: 1,
                elapsedSeconds: 0,
                timeline: [],
                unsyncedLogs: [],
            }),

            initEngine: (config, initialHomeScore = 0, initialAwayScore = 0, initialPeriod = 1) => set(state => ({
                sportConfig: config,
                homeScore: initialHomeScore,
                awayScore: initialAwayScore,
                currentPeriod: initialPeriod,
                elapsedSeconds: 0,
                timeline: [],
                unsyncedLogs: state.unsyncedLogs,
            })),

            recordAction: (actionIdOrAction, targetSide, playerId) => {
                const state = get();
                if (!state.sportConfig) return;

                const actionDef: ScoringAction | undefined =
                    typeof actionIdOrAction === 'string'
                        ? state.sportConfig.scoring_actions.find(a => a.id === actionIdOrAction)
                        : actionIdOrAction;

                if (!actionDef) return;

                // Own-goal / opponent target: score accrues to the other side
                const effectiveSide: 'home' | 'away' =
                    actionDef.target === 'opponent'
                        ? (targetSide === 'home' ? 'away' : 'home')
                        : targetSide;

                const entry: ScoreEntry = {
                    id: Crypto.randomUUID(),
                    event_id: state.activeMatchId ?? '',
                    action_id: actionDef.id,
                    action_label: actionDef.label,
                    action_category: actionDef.category,
                    target_side: targetSide,
                    player_id: playerId,
                    value: actionDef.value,
                    is_negative: actionDef.is_negative ?? false,
                    period: state.currentPeriod,
                    elapsed_seconds: state.elapsedSeconds,
                    client_timestamp: new Date().toISOString(),
                    synced_from_offline: false,
                    is_corrected: false,
                };

                const scoreDelta = entry.is_negative ? -entry.value : entry.value;
                const isScore = actionDef.category === 'score';

                set(prev => ({
                    homeScore: effectiveSide === 'home' && isScore
                        ? prev.homeScore + scoreDelta : prev.homeScore,
                    awayScore: effectiveSide === 'away' && isScore
                        ? prev.awayScore + scoreDelta : prev.awayScore,
                    timeline: [...prev.timeline, entry],
                    unsyncedLogs: [...prev.unsyncedLogs, entry],
                }));

                get().syncOfflineLogs();
            },

            undoLastAction: () => {
                const state = get();
                if (state.timeline.length === 0) return;

                const lastEntry = state.timeline[state.timeline.length - 1];
                const correctionEntry: ScoreEntry = {
                    ...lastEntry,
                    id: Crypto.randomUUID(),
                    is_corrected: true,
                };

                const actionDef = state.sportConfig?.scoring_actions.find(a => a.id === lastEntry.action_id);
                const effectiveSide: 'home' | 'away' =
                    actionDef?.target === 'opponent'
                        ? (lastEntry.target_side === 'home' ? 'away' : 'home')
                        : lastEntry.target_side;

                const scoreDelta = lastEntry.is_negative ? lastEntry.value : -lastEntry.value;
                const isScore = lastEntry.action_category === 'score';

                set(prev => ({
                    homeScore: effectiveSide === 'home' && isScore
                        ? Math.max(0, prev.homeScore + scoreDelta) : prev.homeScore,
                    awayScore: effectiveSide === 'away' && isScore
                        ? Math.max(0, prev.awayScore + scoreDelta) : prev.awayScore,
                    timeline: prev.timeline.slice(0, -1),
                    unsyncedLogs: [...prev.unsyncedLogs, correctionEntry],
                }));

                get().syncOfflineLogs();
            },

            nextPeriod: () => set(state => ({ currentPeriod: state.currentPeriod + 1 })),

            syncOfflineLogs: async () => {
                const state = get();
                if (state.unsyncedLogs.length === 0) return;

                try {
                    const { error } = await supabase.from('score_entries').insert(
                        state.unsyncedLogs.map(log => ({
                            ...log,
                            synced_from_offline: true,
                        }))
                    );

                    if (!error) {
                        if (state.activeMatchId) {
                            await supabase.from('events').update({
                                home_score: state.homeScore,
                                away_score: state.awayScore,
                                current_period: state.currentPeriod,
                                elapsed_seconds: state.elapsedSeconds,
                            }).eq('id', state.activeMatchId);
                        }
                        set({ unsyncedLogs: [] });
                    } else {
                        console.error('Sync failed:', error.message);
                    }
                } catch (err) {
                    console.log('Network unavailable, will retry sync later.');
                }
            },

            syncQueue: async () => get().syncOfflineLogs(),

            clearMatch: () => set({
                activeMatchId: null,
                sportConfig: null,
                homeScore: 0,
                awayScore: 0,
                currentPeriod: 1,
                elapsedSeconds: 0,
                timeline: [],
                unsyncedLogs: [],
            }),
        }),
        {
            name: 'scorewise-score-engine',
            storage: createJSONStorage(() => AsyncStorage),
            // Only persist the offline queue — live scores must not bleed between sessions
            partialize: state => ({ unsyncedLogs: state.unsyncedLogs }),
        }
    )
);
