// app/match/[id].tsx
import React from 'react';
import { View, Text, ScrollView, ActivityIndicator, TouchableOpacity, Share } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { ScoreDisplay } from '../../components/ui/ScoreDisplay';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../constants/colors';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function MatchDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const matchId = Array.isArray(id) ? id[0] : id;

    const { data: match, isLoading } = useQuery({
        queryKey: ['match', matchId],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('events')
                .select('*, sports(*), home_team:home_team_id(name), away_team:away_team_id(name)')
                .eq('id', matchId)
                .single();
            if (error) throw error;
            return data;
        }
    });

    if (isLoading) {
        return <View className="flex-1 bg-bg items-center justify-center"><ActivityIndicator color={Colors.brand} /></View>;
    }

    if (!match) return <View className="flex-1 bg-bg items-center justify-center"><Text className="text-white">Match not found</Text></View>;

    const config = match.sports.config;

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row justify-between items-center p-4">
                <TouchableOpacity onPress={() => router.back()} className="p-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary font-bold flex-1 text-center" numberOfLines={1}>{match.sports.name} Match</Text>
                <TouchableOpacity
                    className="p-2 ml-2"
                    onPress={() => Share.share({ message: `Watch this match on ScoreWise! Match ID: ${matchId}` })}
                >
                    <MaterialCommunityIcons name="share-variant" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1">
                <ScoreDisplay
                    homeTeamName={match.home_team?.name || 'Home'}
                    awayTeamName={match.away_team?.name || 'Away'}
                    homeScore={match.home_score}
                    awayScore={match.away_score}
                    periodLabel={match.status === 'completed' ? 'Full Time' : `${config.periods.label} ${match.current_period}`}
                    isLive={match.status === 'live'}
                />

                {match.status === 'live' && (
                    <View className="px-4 py-6 items-center">
                        <Button
                            label="Watch Live Play-by-Play"
                            onPress={() => router.push(`/match/live/${matchId}` as any)}
                            variant="outline"
                            fullWidth
                        />
                    </View>
                )}

                <View className="p-4 mt-4">
                    <Text className="text-textPrimary font-bold text-lg mb-4">Match Info</Text>
                    <View className="bg-bgSurface rounded-xl p-4 border border-border">
                        <View className="flex-row items-center mb-3">
                            <MaterialCommunityIcons name="calendar" size={20} color={Colors.textMuted} className="w-8" />
                            <Text className="text-textSecondary ml-3">{new Date(match.created_at).toLocaleDateString()}</Text>
                        </View>
                        <View className="flex-row items-center mb-3">
                            <MaterialCommunityIcons name="map-marker" size={20} color={Colors.textMuted} className="w-8" />
                            <Text className="text-textSecondary ml-3">{match.venue || 'No venue specified'}</Text>
                        </View>
                        <View className="flex-row items-center">
                            <MaterialCommunityIcons name="eye" size={20} color={Colors.textMuted} className="w-8" />
                            <Text className="text-textSecondary ml-3">{match.view_count || 0} views</Text>
                        </View>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}
