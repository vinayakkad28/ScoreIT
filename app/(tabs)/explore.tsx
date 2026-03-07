import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { SearchBar } from '../../components/ui/SearchBar';
import { SportChip } from '../../components/ui/SportChip';
import { Avatar } from '../../components/ui/Avatar';
import { MatchCard } from '../../components/ui/MatchCard';
import { EmptyState } from '../../components/ui/EmptyState';
import { Colors } from '../../constants/colors';
import { Sports } from '../../constants/sports';
import { supabase } from '../../lib/supabase';

export default function ExploreScreen() {
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [activeSport, setActiveSport] = useState<string | null>(null);

    const isSearching = search.trim().length >= 2;

    const { data: playerResults, isLoading: playersLoading } = useQuery({
        queryKey: ['explore', 'players', search, activeSport],
        enabled: isSearching,
        queryFn: async () => {
            let query = supabase
                .from('profiles')
                .select('id, display_name, username, avatar_url, city, preferred_sports, reputation_score')
                .ilike('display_name', `%${search}%`)
                .limit(5);
            if (activeSport) {
                query = query.contains('preferred_sports', [activeSport]);
            }
            const { data, error } = await query;
            if (error) throw error;
            return data;
        },
    });

    const { data: teamResults, isLoading: teamsLoading } = useQuery({
        queryKey: ['explore', 'teams', search, activeSport],
        enabled: isSearching,
        queryFn: async () => {
            let query = supabase
                .from('teams')
                .select('id, name, city, sport_id, sports(name, color, icon_name)')
                .ilike('name', `%${search}%`)
                .limit(5);
            const { data, error } = await query;
            if (error) throw error;
            return data;
        },
    });

    const { data: matchResults, isLoading: matchesLoading } = useQuery({
        queryKey: ['explore', 'matches', search],
        enabled: isSearching,
        queryFn: async () => {
            const { data, error } = await supabase
                .from('events')
                .select('id, title, status, home_score, away_score, sports(name, icon_name, color), home_team:home_team_id(name), away_team:away_team_id(name)')
                .ilike('title', `%${search}%`)
                .eq('is_public', true)
                .limit(5);
            if (error) throw error;
            return data;
        },
    });

    const isLoading = playersLoading || teamsLoading || matchesLoading;
    const hasResults = (playerResults?.length ?? 0) + (teamResults?.length ?? 0) + (matchResults?.length ?? 0) > 0;

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            {/* Header */}
            <View className="p-4 bg-bgSurface border-b border-border">
                <Text className="text-textPrimary text-2xl font-bold mb-4">Explore</Text>
                <SearchBar value={search} onChangeText={setSearch} placeholder="Search teams, players, tournaments..." />

                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-4 -mx-4 px-4">
                    <SportChip
                        label="All Sports"
                        color={Colors.brand}
                        isActive={activeSport === null}
                        onPress={() => setActiveSport(null)}
                        className="mr-2"
                    />
                    {Object.values(Sports).map(sport => (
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

            <ScrollView className="flex-1" keyboardShouldPersistTaps="handled">
                {/* Empty state — no search yet */}
                {!isSearching && (
                    <View className="px-4 pt-6">
                        <Text className="text-textSecondary text-sm font-semibold uppercase tracking-wider mb-4">Discover</Text>
                        <View className="gap-3">
                            {[
                                { label: 'Find Players', icon: 'account-search', route: '/discover/players', color: Colors.brand },
                                { label: 'Find Teams', icon: 'shield-search', route: '/discover/opponents', color: Colors.success },
                                { label: 'Find Grounds', icon: 'map-marker-radius', route: '/discover/grounds', color: Colors.warning },
                            ].map(item => (
                                <TouchableOpacity
                                    key={item.label}
                                    onPress={() => router.push(item.route as any)}
                                    className="flex-row items-center bg-bgSurface border border-border rounded-xl p-4"
                                    activeOpacity={0.7}
                                >
                                    <View className="w-10 h-10 rounded-full items-center justify-center mr-3" style={{ backgroundColor: item.color + '20' }}>
                                        <MaterialCommunityIcons name={item.icon as any} size={22} color={item.color} />
                                    </View>
                                    <Text className="text-textPrimary font-semibold text-base flex-1">{item.label}</Text>
                                    <MaterialCommunityIcons name="chevron-right" size={20} color={Colors.textMuted} />
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                )}

                {/* Loading */}
                {isSearching && isLoading && (
                    <View className="items-center py-12">
                        <ActivityIndicator color={Colors.brand} />
                        <Text className="text-textSecondary text-sm mt-2">Searching...</Text>
                    </View>
                )}

                {/* No results */}
                {isSearching && !isLoading && !hasResults && (
                    <EmptyState
                        iconName="magnify-close"
                        title="No results found"
                        subtitle={`Nothing matched "${search}". Try a different search.`}
                    />
                )}

                {/* Players section */}
                {isSearching && (playerResults?.length ?? 0) > 0 && (
                    <View className="px-4 pt-5">
                        <Text className="text-textSecondary text-xs font-semibold uppercase tracking-wider mb-3">Players</Text>
                        {playerResults!.map(player => (
                            <TouchableOpacity
                                key={player.id}
                                onPress={() => router.push(`/player/${player.id}` as any)}
                                className="flex-row items-center bg-bgSurface border border-border rounded-xl p-3 mb-2"
                                activeOpacity={0.7}
                            >
                                <Avatar size={40} url={player.avatar_url} name={player.display_name} />
                                <View className="flex-1 ml-3">
                                    <Text className="text-textPrimary font-semibold">{player.display_name}</Text>
                                    <Text className="text-textMuted text-xs">@{player.username}{player.city ? ` · ${player.city}` : ''}</Text>
                                </View>
                                <View className="items-end">
                                    <Text className="text-brandLight text-xs font-semibold">{player.reputation_score ?? 0} pts</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}

                {/* Teams section */}
                {isSearching && (teamResults?.length ?? 0) > 0 && (
                    <View className="px-4 pt-5">
                        <Text className="text-textSecondary text-xs font-semibold uppercase tracking-wider mb-3">Teams</Text>
                        {teamResults!.map((team: any) => (
                            <TouchableOpacity
                                key={team.id}
                                onPress={() => router.push(`/team/${team.id}` as any)}
                                className="flex-row items-center bg-bgSurface border border-border rounded-xl p-3 mb-2"
                                activeOpacity={0.7}
                            >
                                <View
                                    className="w-10 h-10 rounded-full items-center justify-center mr-3"
                                    style={{ backgroundColor: (team.sports?.color || Colors.brand) + '20' }}
                                >
                                    <MaterialCommunityIcons
                                        name={(team.sports?.icon_name || 'shield') as any}
                                        size={20}
                                        color={team.sports?.color || Colors.brand}
                                    />
                                </View>
                                <View className="flex-1">
                                    <Text className="text-textPrimary font-semibold">{team.name}</Text>
                                    <Text className="text-textMuted text-xs">{team.sports?.name}{team.city ? ` · ${team.city}` : ''}</Text>
                                </View>
                                <MaterialCommunityIcons name="chevron-right" size={20} color={Colors.textMuted} />
                            </TouchableOpacity>
                        ))}
                    </View>
                )}

                {/* Matches section */}
                {isSearching && (matchResults?.length ?? 0) > 0 && (
                    <View className="px-4 pt-5 pb-8">
                        <Text className="text-textSecondary text-xs font-semibold uppercase tracking-wider mb-3">Matches</Text>
                        {matchResults!.map((match: any) => (
                            <MatchCard
                                key={match.id}
                                id={match.id}
                                sportIcon={match.sports?.icon_name || 'trophy'}
                                sportColor={match.sports?.color || Colors.brand}
                                homeTeam={{ name: match.home_team?.name || 'Home', score: match.home_score }}
                                awayTeam={{ name: match.away_team?.name || 'Away', score: match.away_score }}
                                status={match.status}
                                timeLabel={match.status === 'live' ? 'LIVE' : match.status === 'completed' ? 'FT' : 'Soon'}
                                onPress={() => router.push(`/match/${match.id}` as any)}
                            />
                        ))}
                    </View>
                )}

                <View className="h-8" />
            </ScrollView>
        </SafeAreaView>
    );
}
