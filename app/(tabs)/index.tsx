import React from 'react';
import { View, Text, ScrollView, RefreshControl, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { MatchCard } from '../../components/ui/MatchCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { SkeletonList } from '../../components/ui/Skeleton';
import { Colors } from '../../constants/colors';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';

export default function HomeFeed() {
    const router = useRouter();
    const { profile } = useAuth();

    const { data: liveMatches, isLoading: liveLoading, refetch: refetchLive } = useQuery({
        queryKey: ['matches', 'live'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('events')
                .select(`*, sports(name, icon_name, color), home_team:home_team_id(name), away_team:away_team_id(name)`)
                .eq('status', 'live')
                .order('created_at', { ascending: false })
                .limit(5);
            if (error) throw error;
            return data;
        }
    });

    const { data: recentMatches, isLoading: recentLoading, refetch: refetchRecent } = useQuery({
        queryKey: ['matches', 'recent'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('events')
                .select(`*, sports(name, icon_name, color), home_team:home_team_id(name), away_team:away_team_id(name)`)
                .eq('status', 'completed')
                .order('end_time', { ascending: false })
                .limit(10);
            if (error) throw error;
            return data;
        }
    });

    const onRefresh = React.useCallback(() => {
        refetchLive();
        refetchRecent();
    }, [refetchLive, refetchRecent]);

    const renderHeader = () => (
        <View className="flex-row justify-between items-center px-4 py-3 bg-bgSurface border-b border-border">
            <View>
                <Text className="text-textSecondary text-sm">Welcome back,</Text>
                <Text className="text-textPrimary text-xl font-bold">{profile?.display_name || 'Athlete'}</Text>
            </View>
            <TouchableOpacity onPress={() => router.push('/notifications')} className="relative p-2">
                <MaterialCommunityIcons name="bell-outline" size={24} color={Colors.textPrimary} />
                <View className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full" />
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            {renderHeader()}
            <ScrollView
                className="flex-1"
                refreshControl={<RefreshControl refreshing={liveLoading || recentLoading} onRefresh={onRefresh} tintColor={Colors.brand} />}
            >
                <View className="py-4">
                    <View className="flex-row justify-between items-center px-4 mb-3">
                        <Text className="text-textPrimary font-bold text-lg">Live Matches</Text>
                        <TouchableOpacity onPress={() => router.push('/(tabs)/explore?tab=live')}>
                            <Text className="text-brandLight font-semibold text-sm">View All</Text>
                        </TouchableOpacity>
                    </View>

                    {liveLoading ? (
                        <View className="px-4"><SkeletonList count={1} /></View>
                    ) : liveMatches?.length ? (
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
                            {liveMatches.map((match: any) => (
                                <View key={match.id} className="w-[300px] mr-4">
                                    <MatchCard
                                        id={match.id}
                                        sportIcon={(match.sports as any)?.icon_name || 'trophy'}
                                        sportColor={(match.sports as any)?.color || Colors.brand}
                                        homeTeam={{ name: (match.home_team as any)?.name || 'Home', score: match.home_score }}
                                        awayTeam={{ name: (match.away_team as any)?.name || 'Away', score: match.away_score }}
                                        status="live"
                                        timeLabel="Live"
                                        onPress={() => router.push(`/match/${match.id}`)}
                                    />
                                </View>
                            ))}
                        </ScrollView>
                    ) : (
                        <EmptyState
                            iconName="whistle"
                            title="No live matches"
                            subtitle="There are no matches happening right now."
                        />
                    )}
                </View>

                <View className="py-4 px-4 border-t border-border bg-bgSurface mt-2 flex-1">
                    <Text className="text-textPrimary font-bold text-lg mb-3">Recent Results</Text>
                    {recentLoading ? (
                        <SkeletonList count={3} />
                    ) : recentMatches?.length ? (
                        recentMatches.map((match: any) => (
                            <MatchCard
                                key={match.id}
                                id={match.id}
                                sportIcon={(match.sports as any)?.icon_name || 'trophy'}
                                sportColor={(match.sports as any)?.color || Colors.brand}
                                homeTeam={{ name: (match.home_team as any)?.name || 'Home', score: match.home_score }}
                                awayTeam={{ name: (match.away_team as any)?.name || 'Away', score: match.away_score }}
                                status="completed"
                                timeLabel="FT"
                                onPress={() => router.push(`/match/${match.id}`)}
                            />
                        ))
                    ) : (
                        <EmptyState
                            iconName="history"
                            title="No recent matches"
                            subtitle="Completed matches will appear here."
                        />
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
