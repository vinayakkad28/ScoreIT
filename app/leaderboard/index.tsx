// app/leaderboard/index.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { LeaderboardRow } from '../../components/ui/LeaderboardRow';
import { SportChip } from '../../components/ui/SportChip';
import { EmptyState } from '../../components/ui/EmptyState';
import { Colors } from '../../constants/colors';
import { Sports } from '../../constants/sports';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';

export default function LeaderboardScreen() {
    const router = useRouter();
    const { profile } = useAuth();
    const [activeSport, setActiveSport] = useState<string | null>(null);

    const { data: leaders, isLoading } = useQuery({
        queryKey: ['leaderboard', activeSport],
        queryFn: async () => {
            let query = supabase
                .from('profiles')
                .select('id, display_name, username, city, avatar_url, preferred_sports, reputation_score, total_matches_scored')
                .order('reputation_score', { ascending: false })
                .limit(25);

            if (activeSport) {
                query = query.contains('preferred_sports', [activeSport]);
            }

            const { data, error } = await query;
            if (error) throw error;
            return data;
        },
    });

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            {/* Header */}
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary text-xl font-bold ml-2">Global Rankings</Text>
            </View>

            {/* Sport filter */}
            <View className="bg-bgSurface border-b border-border">
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-4 py-3">
                    <SportChip
                        label="All Sports"
                        color={Colors.brand}
                        isActive={activeSport === null}
                        onPress={() => setActiveSport(null)}
                        className="mr-2"
                    />
                    {Object.values(Sports).slice(0, 8).map(sport => (
                        <SportChip
                            key={sport.slug}
                            label={sport.name}
                            color={sport.color}
                            isActive={activeSport === sport.slug}
                            onPress={() => setActiveSport(sport.slug)}
                            className="mr-2"
                        />
                    ))}
                    <View className="w-4" />
                </ScrollView>
            </View>

            {isLoading ? (
                <View className="flex-1 items-center justify-center">
                    <ActivityIndicator color={Colors.brand} />
                </View>
            ) : !leaders?.length ? (
                <EmptyState
                    iconName="trophy-outline"
                    title="No rankings yet"
                    subtitle="Complete matches to appear on the leaderboard."
                />
            ) : (
                <ScrollView className="flex-1 pt-2">
                    {leaders.map((entry, index) => (
                        <TouchableOpacity
                            key={entry.id}
                            onPress={() => router.push(`/player/${entry.id}` as any)}
                            activeOpacity={0.7}
                        >
                            <LeaderboardRow
                                rank={index + 1}
                                name={entry.display_name}
                                city={entry.city || ''}
                                primaryStat={String(entry.reputation_score ?? 0)}
                                statLabel="Pts"
                                trend={index < 3 ? 'up' : 'same'}
                                isCurrentUser={entry.id === profile?.id}
                            />
                        </TouchableOpacity>
                    ))}
                    <View className="h-8" />
                </ScrollView>
            )}
        </SafeAreaView>
    );
}
