// app/match/live/[id].tsx
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useScoreEngine } from '../../../stores/scoreEngine';
import { ScoreDisplay } from '../../../components/ui/ScoreDisplay';
import { Button } from '../../../components/ui/Button';
import { OfflineBanner } from '../../../components/ui/OfflineBanner';
import { supabase } from '../../../lib/supabase';
import { Colors } from '../../../constants/colors';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function LiveScoringScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const matchId = Array.isArray(id) ? id[0] : id;

    const [loading, setLoading] = useState(true);
    const [matchData, setMatchData] = useState<any>(null);

    const { initMatch, sportConfig, homeScore, awayScore, currentPeriod, recordAction, undoLastAction, syncOfflineLogs, nextPeriod } = useScoreEngine();

    useEffect(() => {
        async function fetchMatch() {
            const { data, error } = await supabase
                .from('events')
                .select('*, sports(*), home_team_id(*), away_team_id(*)')
                .eq('id', matchId)
                .single();

            if (error || !data) {
                Alert.alert('Error', 'Match not found');
                router.back();
                return;
            }

            setMatchData(data);
            initMatch(matchId, data.sports.config);

            // If match is upcoming, start it
            if (data.status === 'upcoming') {
                await supabase.from('events').update({ status: 'live' }).eq('id', matchId);
            }

            setLoading(false);
        }
        fetchMatch();
    }, [matchId, initMatch]);

    const handleEndMatch = async () => {
        Alert.alert(
            "End Match",
            "Are you sure you want to end this match? This cannot be undone.",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "End Match", style: "destructive", onPress: async () => {
                        // Sync any pending logs first
                        await syncOfflineLogs();
                        // Mark as complete
                        await supabase.from('events').update({ status: 'completed' }).eq('id', matchId);
                        router.replace(`/match/${matchId}`);
                    }
                }
            ]
        );
    };

    if (loading || !sportConfig) {
        return (
            <View className="flex-1 bg-bg items-center justify-center">
                <Text className="text-textSecondary">Loading engine...</Text>
            </View>
        );
    }

    const periodLabel = `${sportConfig.periods.label} ${currentPeriod}`;
    const scoringActions = sportConfig.scoring_actions;

    return (
        <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-bg">
            <OfflineBanner />

            {/* Header */}
            <View className="flex-row justify-between items-center p-4 bg-bgSurface border-b border-border">
                <Button label="Exit" onPress={() => router.back()} variant="ghost" size="sm" />
                <Text className="text-textPrimary font-bold text-lg">Score Keeper</Text>
                <Button label="End" onPress={handleEndMatch} variant="danger" size="sm" />
            </View>

            <ScoreDisplay
                homeTeamName={matchData.home_team_id?.name || 'Home'}
                awayTeamName={matchData.away_team_id?.name || 'Away'}
                homeScore={homeScore}
                awayScore={awayScore}
                periodLabel={periodLabel}
                isLive={true}
            />

            {/* Control Panel */}
            <View className="flex-row justify-between p-4 bg-bgElevated border-b border-border">
                <TouchableOpacity onPress={undoLastAction} className="flex-row items-center p-2">
                    <MaterialCommunityIcons name="undo" size={20} color={Colors.textPrimary} />
                    <Text className="ml-2 font-bold text-textPrimary">Undo</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => {
                        const nextLabel = currentPeriod >= sportConfig.periods.count
                            ? (sportConfig.periods.overtime_label || 'Overtime')
                            : `${sportConfig.periods.label} ${currentPeriod + 1}`;
                        Alert.alert(
                            `End ${sportConfig.periods.label} ${currentPeriod}`,
                            `Advance to ${nextLabel}?`,
                            [
                                { text: 'Cancel', style: 'cancel' },
                                { text: 'Confirm', onPress: () => { nextPeriod(); syncOfflineLogs(); } },
                            ]
                        );
                    }}
                    className="flex-row items-center p-2"
                >
                    <Text className="mr-2 font-bold text-textPrimary">Next {sportConfig.periods.label}</Text>
                    <MaterialCommunityIcons name="step-forward" size={20} color={Colors.textPrimary} />
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1 p-4">
                <Text className="text-textSecondary text-center mb-6 uppercase tracking-wider text-xs font-bold">Scoring Actions</Text>

                <View className="flex-row justify-between mb-8">
                    {/* Home Controls */}
                    <View className="flex-1 pr-2">
                        <Text className="font-bold text-brandLight mb-3text-center mb-4">HOME</Text>
                        {scoringActions.map(action => (
                            <TouchableOpacity
                                key={`home-${action.id}`}
                                onPress={() => recordAction(action.id, 'home')}
                                className="bg-bgSurface border border-border rounded-xl p-3 mb-3 items-center"
                                style={{ borderLeftWidth: 4, borderLeftColor: action.color }}
                            >
                                <Text className="text-textPrimary font-bold">{action.label}</Text>
                                {action.value > 0 && <Text className="text-textMuted text-xs mt-1">+{action.value}</Text>}
                            </TouchableOpacity>
                        ))}
                    </View>

                    <View className="w-px bg-border mx-2" />

                    {/* Away Controls */}
                    <View className="flex-1 pl-2">
                        <Text className="font-bold text-danger mb-3text-center mb-4 text-right">AWAY</Text>
                        {scoringActions.map(action => (
                            <TouchableOpacity
                                key={`away-${action.id}`}
                                onPress={() => recordAction(action.id, 'away')}
                                className="bg-bgSurface border border-border rounded-xl p-3 mb-3 items-center"
                                style={{ borderRightWidth: 4, borderRightColor: action.color }}
                            >
                                <Text className="text-textPrimary font-bold">{action.label}</Text>
                                {action.value > 0 && <Text className="text-textMuted text-xs mt-1">+{action.value}</Text>}
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
