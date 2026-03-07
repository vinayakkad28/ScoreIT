// app/player/[id].tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { supabase } from '../../lib/supabase';
import { Avatar } from '../../components/ui/Avatar';
import { StatCard } from '../../components/ui/StatCard';
import { Colors } from '../../constants/colors';

export default function PlayerProfileScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const playerId = Array.isArray(id) ? id[0] : id;

    const { data: player, isLoading: profileLoading } = useQuery({
        queryKey: ['player', playerId],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', playerId)
                .single();
            if (error) throw error;
            return data;
        },
    });

    const { data: stats } = useQuery({
        queryKey: ['player', playerId, 'stats'],
        enabled: !!playerId,
        queryFn: async () => {
            const { data, error } = await supabase
                .from('player_season_stats')
                .select('*, sports(name, icon_name, color)')
                .eq('player_id', playerId)
                .order('season_year', { ascending: false });
            if (error) return [];
            return data;
        },
    });

    const { data: achievements } = useQuery({
        queryKey: ['player', playerId, 'achievements'],
        enabled: !!playerId,
        queryFn: async () => {
            const { data, error } = await supabase
                .from('achievements')
                .select('*, sports(name)')
                .eq('player_id', playerId)
                .order('earned_at', { ascending: false })
                .limit(6);
            if (error) return [];
            return data;
        },
    });

    if (profileLoading) {
        return <View className="flex-1 bg-bg items-center justify-center"><ActivityIndicator color={Colors.brand} /></View>;
    }

    if (!player) {
        return (
            <SafeAreaView edges={['top']} className="flex-1 bg-bg items-center justify-center">
                <Text className="text-textSecondary">Player not found</Text>
            </SafeAreaView>
        );
    }

    // Aggregate totals across all sports/seasons
    const totalMatches = stats?.reduce((acc, s) => acc + (s.matches_played ?? 0), 0) ?? 0;
    const totalGoals = stats?.reduce((acc, s) => acc + (s.total_goals ?? 0), 0) ?? 0;
    const totalRuns = stats?.reduce((acc, s) => acc + (s.total_runs ?? 0), 0) ?? 0;
    const totalAssists = stats?.reduce((acc, s) => acc + (s.total_assists ?? 0), 0) ?? 0;

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4">
                <TouchableOpacity onPress={() => router.back()} className="p-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary font-bold text-lg ml-2 flex-1">Athlete Passport</Text>
            </View>

            <ScrollView className="flex-1">
                {/* Profile header */}
                <View className="items-center py-6 bg-bgSurface border-b border-border">
                    <Avatar name={player.display_name} url={player.avatar_url} size="2xl" badgeType="online" />
                    <Text className="text-textPrimary text-2xl font-bold mt-4">{player.display_name}</Text>
                    <Text className="text-brandLight text-base font-semibold mb-1">@{player.username}</Text>
                    {player.city && (
                        <View className="flex-row items-center mb-4">
                            <MaterialCommunityIcons name="map-marker" size={12} color={Colors.textMuted} />
                            <Text className="text-textMuted text-sm ml-1">{player.city}</Text>
                        </View>
                    )}

                    {/* Aggregate stats */}
                    <View className="flex-row px-4 w-full gap-2">
                        <StatCard label="Matches" value={totalMatches || player.total_matches_scored || 0} icon="whistle" />
                        {totalGoals > 0 && <StatCard label="Goals" value={totalGoals} icon="soccer" iconColor={Colors.football} />}
                        {totalRuns > 0 && <StatCard label="Runs" value={totalRuns} icon="cricket" iconColor={Colors.cricket} />}
                        {totalAssists > 0 && <StatCard label="Assists" value={totalAssists} icon="shoe-cleat" />}
                    </View>
                </View>

                {/* Per-sport season stats */}
                {stats && stats.length > 0 && (
                    <View className="p-4 mt-2">
                        <Text className="text-textPrimary font-bold text-lg mb-3">Season Stats</Text>
                        {stats.map((s: any) => (
                            <View key={`${s.player_id}-${s.sport_id}-${s.season_year}`} className="bg-bgSurface border border-border rounded-xl p-4 mb-3">
                                <View className="flex-row items-center justify-between mb-3">
                                    <View className="flex-row items-center">
                                        <MaterialCommunityIcons
                                            name={(s.sports?.icon_name || 'trophy') as any}
                                            size={18}
                                            color={s.sports?.color || Colors.brand}
                                        />
                                        <Text className="text-textPrimary font-bold ml-2">{s.sports?.name || 'Unknown'}</Text>
                                    </View>
                                    <Text className="text-textMuted text-xs">{s.season_year}</Text>
                                </View>
                                <View className="flex-row gap-3 flex-wrap">
                                    {s.matches_played > 0 && <Text className="text-textSecondary text-sm">{s.matches_played} Matches</Text>}
                                    {s.total_goals > 0 && <Text className="text-textSecondary text-sm">{s.total_goals} Goals</Text>}
                                    {s.total_runs > 0 && <Text className="text-textSecondary text-sm">{s.total_runs} Runs</Text>}
                                    {s.total_wickets > 0 && <Text className="text-textSecondary text-sm">{s.total_wickets} Wickets</Text>}
                                    {s.total_assists > 0 && <Text className="text-textSecondary text-sm">{s.total_assists} Assists</Text>}
                                </View>
                            </View>
                        ))}
                    </View>
                )}

                {/* Trophy cabinet */}
                <View className="p-4 mt-2">
                    <Text className="text-textPrimary font-bold text-lg mb-4">Trophy Cabinet</Text>
                    {achievements && achievements.length > 0 ? (
                        <View className="flex-row flex-wrap gap-3">
                            {achievements.map((ach: any) => (
                                <View key={ach.id} className="items-center bg-bgSurface border border-border rounded-xl p-4 flex-1 min-w-[100px]">
                                    <MaterialCommunityIcons name="trophy" size={28} color={Colors.gold} />
                                    <Text className="text-textPrimary font-semibold text-xs mt-2 text-center">{ach.achievement_type.replace(/_/g, ' ')}</Text>
                                    {ach.sports?.name && <Text className="text-textMuted text-xs mt-0.5">{ach.sports.name}</Text>}
                                </View>
                            ))}
                        </View>
                    ) : (
                        <View className="bg-bgSurface border border-border rounded-xl p-6 items-center">
                            <MaterialCommunityIcons name="trophy-outline" size={36} color={Colors.textMuted} />
                            <Text className="text-textSecondary text-sm mt-2">No achievements yet</Text>
                            <Text className="text-textMuted text-xs mt-1">Play matches to earn trophies</Text>
                        </View>
                    )}
                </View>

                <View className="h-8" />
            </ScrollView>
        </SafeAreaView>
    );
}
