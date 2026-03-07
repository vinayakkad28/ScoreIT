// app/(tabs)/my-events.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import { EmptyState } from '../../components/ui/EmptyState';
import { Colors } from '../../constants/colors';

const STATUS_COLOR: Record<string, string> = {
    live: Colors.error,
    upcoming: Colors.warning,
    completed: Colors.textMuted,
};

export default function MyEventsScreen() {
    const router = useRouter();
    const { session } = useAuth();
    const [tab, setTab] = useState<'scorekeeper' | 'following'>('scorekeeper');

    const { data: myMatches, isLoading: matchLoading } = useQuery({
        queryKey: ['my-events', 'scorekeeper', session?.user?.id],
        enabled: !!session?.user?.id,
        queryFn: async () => {
            const { data, error } = await supabase
                .from('events')
                .select('id, title, status, home_score, away_score, start_time, sports(name, icon_name, color), home_team:home_team_id(name), away_team:away_team_id(name)')
                .eq('created_by', session!.user.id)
                .order('start_time', { ascending: false })
                .limit(20);
            if (error) return [];
            return data;
        },
    });

    const { data: followedMatches, isLoading: followLoading } = useQuery({
        queryKey: ['my-events', 'following', session?.user?.id],
        enabled: !!session?.user?.id && tab === 'following',
        queryFn: async () => {
            // Get events where I'm assigned as a scorekeeper
            const { data, error } = await supabase
                .from('scorekeepers')
                .select('events(id, title, status, home_score, away_score, start_time, sports(name, icon_name, color), home_team:home_team_id(name), away_team:away_team_id(name))')
                .eq('user_id', session!.user.id)
                .order('created_at', { ascending: false })
                .limit(20);
            if (error) return [];
            return data?.map((s: any) => s.events).filter(Boolean) ?? [];
        },
    });

    const isLoading = tab === 'scorekeeper' ? matchLoading : followLoading;
    const events = tab === 'scorekeeper' ? myMatches : followedMatches;

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="px-4 py-4 border-b border-border bg-bgSurface">
                <Text className="text-textPrimary text-2xl font-bold">My Events</Text>
            </View>

            {/* Tabs */}
            <View className="flex-row border-b border-border bg-bgSurface">
                {(['scorekeeper', 'following'] as const).map(t => (
                    <TouchableOpacity
                        key={t}
                        className={`flex-1 p-4 border-b-2 ${tab === t ? 'border-brand' : 'border-transparent'}`}
                        onPress={() => setTab(t)}
                    >
                        <Text
                            className={`font-bold text-center capitalize ${tab === t ? 'text-brandLight' : 'text-textSecondary'}`}
                        >
                            {t === 'scorekeeper' ? 'My Matches' : 'Assigned'}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {isLoading ? (
                <View className="flex-1 items-center justify-center">
                    <ActivityIndicator color={Colors.brand} />
                </View>
            ) : !events?.length ? (
                <EmptyState
                    iconName="calendar-blank-outline"
                    title={tab === 'scorekeeper' ? 'No matches created' : 'No assignments'}
                    subtitle={tab === 'scorekeeper' ? 'Create a match to see it here.' : 'Matches you are assigned to score will appear here.'}
                    buttonLabel={tab === 'scorekeeper' ? 'Create Match' : undefined}
                    onButtonPress={tab === 'scorekeeper' ? () => router.push('/match/create' as any) : undefined}
                />
            ) : (
                <ScrollView className="flex-1 p-4">
                    {events.map((match: any) => {
                        const statusColor = STATUS_COLOR[match.status] ?? Colors.textMuted;
                        const sportColor = match.sports?.color || Colors.brand;
                        return (
                            <TouchableOpacity
                                key={match.id}
                                onPress={() => match.status === 'live'
                                    ? router.push(`/match/live/${match.id}` as any)
                                    : router.push(`/match/${match.id}` as any)
                                }
                                className="bg-bgSurface border border-border rounded-xl p-4 mb-3"
                                activeOpacity={0.7}
                            >
                                <View className="flex-row items-center justify-between mb-2">
                                    <View className="flex-row items-center">
                                        <MaterialCommunityIcons
                                            name={(match.sports?.icon_name || 'trophy') as any}
                                            size={16}
                                            color={sportColor}
                                        />
                                        <Text className="text-textMuted text-xs ml-1.5">{match.sports?.name}</Text>
                                    </View>
                                    <View
                                        className="px-2 py-0.5 rounded"
                                        style={{ backgroundColor: statusColor + '20' }}
                                    >
                                        <Text className="text-xs font-bold" style={{ color: statusColor }}>
                                            {match.status === 'live' ? 'LIVE' : match.status === 'completed' ? 'FT' : 'Upcoming'}
                                        </Text>
                                    </View>
                                </View>

                                <View className="flex-row items-center justify-between">
                                    <Text className="text-textPrimary font-semibold flex-1" numberOfLines={1}>
                                        {match.home_team?.name || 'Home'} vs {match.away_team?.name || 'Away'}
                                    </Text>
                                    {(match.status === 'live' || match.status === 'completed') && match.home_score != null && (
                                        <Text className="text-textPrimary font-bold ml-3">
                                            {match.home_score} – {match.away_score}
                                        </Text>
                                    )}
                                </View>

                                {match.start_time && (
                                    <Text className="text-textMuted text-xs mt-1">
                                        {new Date(match.start_time).toLocaleString()}
                                    </Text>
                                )}

                                {match.status === 'live' && (
                                    <View className="mt-3 flex-row items-center bg-brand/10 rounded-lg px-3 py-2">
                                        <MaterialCommunityIcons name="play-circle" size={16} color={Colors.brand} />
                                        <Text className="text-brand text-sm font-semibold ml-1.5">Tap to resume scoring</Text>
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                    <View className="h-8" />
                </ScrollView>
            )}
        </SafeAreaView>
    );
}
