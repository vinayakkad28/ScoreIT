// app/discover/players.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../constants/colors';
import { SearchBar } from '../../components/ui/SearchBar';
import { EmptyState } from '../../components/ui/EmptyState';
import { Avatar } from '../../components/ui/Avatar';
import { SportChip } from '../../components/ui/SportChip';
import { Sports } from '../../constants/sports';
import { supabase } from '../../lib/supabase';

export default function FindPlayersScreen() {
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [activeSport, setActiveSport] = useState<string | null>(null);

    const { data: players, isLoading } = useQuery({
        queryKey: ['players', 'discover', search, activeSport],
        queryFn: async () => {
            let query = supabase
                .from('profiles')
                .select('id, display_name, username, avatar_url, city, preferred_sports, reputation_score, is_looking_for_team')
                .eq('is_looking_for_team', true)
                .order('reputation_score', { ascending: false })
                .limit(25);

            if (search.trim().length >= 2) {
                query = query.ilike('display_name', `%${search}%`);
            }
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
                <Text className="text-textPrimary text-xl font-bold ml-2">Find Athletes</Text>
            </View>

            {/* Search + filter */}
            <View className="p-4 bg-bgSurface border-b border-border">
                <SearchBar value={search} onChangeText={setSearch} placeholder="Search by name or city..." />
                <View className="flex-row items-center mt-2">
                    <MaterialCommunityIcons name="map-marker-radius" size={14} color={Colors.brandLight} />
                    <Text className="text-brandLight text-xs ml-1 font-semibold">Showing players looking for a team</Text>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-3 -mx-4 px-4">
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

            <ScrollView className="flex-1 px-4 pt-4">
                {isLoading && (
                    <View className="items-center py-10">
                        <ActivityIndicator color={Colors.brand} />
                    </View>
                )}

                {!isLoading && !players?.length && (
                    <EmptyState
                        iconName="account-search-outline"
                        title="No players found"
                        subtitle="Try a different sport or search term."
                    />
                )}

                {players?.map(player => (
                    <TouchableOpacity
                        key={player.id}
                        onPress={() => router.push(`/player/${player.id}` as any)}
                        className="flex-row items-center bg-bgSurface border border-border rounded-xl p-3 mb-3"
                        activeOpacity={0.7}
                    >
                        <Avatar size={48} url={player.avatar_url} name={player.display_name} />
                        <View className="flex-1 ml-3">
                            <Text className="text-textPrimary font-semibold text-base">{player.display_name}</Text>
                            <Text className="text-textMuted text-xs">@{player.username}{player.city ? ` · ${player.city}` : ''}</Text>
                            {(player.preferred_sports as string[] | null)?.length ? (
                                <Text className="text-brandLight text-xs mt-0.5">
                                    {(player.preferred_sports as string[]).slice(0, 3).map(s => s.replace('_', ' ')).join(' · ')}
                                </Text>
                            ) : null}
                        </View>
                        <View className="items-end">
                            <Text className="text-textSecondary text-xs">{player.reputation_score ?? 0} pts</Text>
                            <View className="bg-success/10 border border-success/30 rounded px-1.5 py-0.5 mt-1">
                                <Text className="text-success text-xs font-semibold">Open</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                ))}

                <View className="h-8" />
            </ScrollView>
        </SafeAreaView>
    );
}
