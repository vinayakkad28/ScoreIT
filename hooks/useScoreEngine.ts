import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SportConfig, ScoringAction } from '../types/sport';

export interface ScoreEntry {
    id: string;
    actionId: string;
    value: number;
    isNegative: boolean;
    target: 'home' | 'away' | 'participant' | 'none' | 'team' | 'opponent';
    teamId?: string;
    playerId?: string;
    timestamp: number;
    period: number;
    synced: boolean;
}

interface ScoreEngineState {
    homeScore: number;
    awayScore: number;
    currentPeriod: number;
    timeline: ScoreEntry[];
    offlineQueue: ScoreEntry[];
    config: SportConfig | null;

    initEngine: (config: SportConfig, initialHomeScore?: number, initialAwayScore?: number, initialPeriod?: number) => void;
    recordAction: (action: ScoringAction, teamId: string, playerId?: string) => void;
    undoLastAction: () => void;
    syncQueue: () => Promise<void>;
    nextPeriod: () => void;
}

export const useScoreEngine = create<ScoreEngineState>()(
    persist(
        (set, get) => ({
            homeScore: 0,
            awayScore: 0,
            currentPeriod: 1,
            timeline: [],
            offlineQueue: [],
            config: null,

            initEngine: (config, initialHomeScore = 0, initialAwayScore = 0, initialPeriod = 1) => {
                set({
                    config,
                    homeScore: initialHomeScore,
                    awayScore: initialAwayScore,
                    currentPeriod: initialPeriod,
                    timeline: [],
                });
            },

            recordAction: (action, teamId, playerId) => {
                const { homeScore, awayScore, currentPeriod } = get();

                const entry: ScoreEntry = {
                    id: Math.random().toString(36).substring(7), // Should use UUID, temp for now
                    actionId: action.id,
                    value: action.value,
                    isNegative: action.is_negative ?? false,
                    target: action.target as ScoreEntry['target'],
                    teamId,
                    playerId,
                    timestamp: Date.now(),
                    period: currentPeriod,
                    synced: false,
                };

                let newHomeScore = homeScore;
                let newAwayScore = awayScore;

                if (action.category === 'score') {
                    // Simplistic team mapping: we need to know if teamId is home or away
                    // For now assume caller manages 'home' vs 'away' target string directly in teamId param
                    const netValue = (action.is_negative ?? false) ? -action.value : action.value;

                    if (teamId === 'home') {
                        if (action.target === 'opponent') {
                            newAwayScore += netValue;
                        } else {
                            newHomeScore += netValue;
                        }
                    } else if (teamId === 'away') {
                        if (action.target === 'opponent') {
                            newHomeScore += netValue;
                        } else {
                            newAwayScore += netValue;
                        }
                    }
                }

                set(state => ({
                    homeScore: newHomeScore,
                    awayScore: newAwayScore,
                    timeline: [...state.timeline, entry],
                    offlineQueue: [...state.offlineQueue, entry],
                }));
            },

            undoLastAction: () => {
                const { timeline, offlineQueue, config } = get();
                if (timeline.length === 0) return;

                const lastAction = timeline[timeline.length - 1];

                // Reverse scoring logic
                let newHomeScore = get().homeScore;
                let newAwayScore = get().awayScore;

                if (lastAction.value > 0) {
                    const netValue = lastAction.isNegative ? -lastAction.value : lastAction.value;
                    if (lastAction.teamId === 'home') {
                        if (lastAction.target === 'opponent') newAwayScore -= netValue;
                        else newHomeScore -= netValue;
                    } else if (lastAction.teamId === 'away') {
                        if (lastAction.target === 'opponent') newHomeScore -= netValue;
                        else newAwayScore -= netValue;
                    }
                }

                set(state => ({
                    homeScore: newHomeScore,
                    awayScore: newAwayScore,
                    timeline: state.timeline.slice(0, -1),
                    // We could also remove from offline queue if not synced yet, 
                    // or add an 'undo' entry if already synced
                    offlineQueue: state.offlineQueue.filter(entry => entry.id !== lastAction.id),
                }));
            },

            syncQueue: async () => {
                // Mock sync
                const { offlineQueue } = get();
                if (offlineQueue.length === 0) return;

                try {
                    // Fake API call
                    await new Promise(resolve => setTimeout(resolve, 500));

                    // Mark all as synced
                    set(state => ({
                        offlineQueue: [],
                        timeline: state.timeline.map(item => ({ ...item, synced: true }))
                    }));
                } catch (e) {
                    console.error("Sync failed", e);
                }
            },

            nextPeriod: () => {
                set(state => ({ currentPeriod: state.currentPeriod + 1 }));
            }
        }),
        {
            name: 'score-engine-storage',
            storage: createJSONStorage(() => AsyncStorage),
            // Only persist the offline queue — score state must NOT bleed between matches
            partialize: (state) => ({ offlineQueue: state.offlineQueue }),
        }
    )
);
