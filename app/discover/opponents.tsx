// app/discover/opponents.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../constants/colors';
import { SearchBar } from '../../components/ui/SearchBar';
import { EmptyState } from '../../components/ui/EmptyState';
import { SportChip } from '../../components/ui/SportChip';
import { Sports } from '../../constants/sports';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';

export default function FindOpponentsScreen() {
    const router = useRouter();
    const { profile } = useAuth();
    const [search, setSearch] = useState('');
    const [activeSport, setActiveSport] = useState<string | null>(null);

    const { data: teams, isLoading } = useQuery({
        queryKey: ['teams', 'discover', search, activeSport],
        queryFn: async () => {
            let query = supabase
                .from('teams')
                .select('id, name, short_name, city, sport_id, sports(name, color, icon_name)')
                .order('name')
                .limit(25);

            if (search.trim().length >= 2) {
                query = query.ilike('name', `%${search}%`);
            }

            const { data, error } = await query;
            if (error) throw error;
            return data;
        },
    });

    const handleUpdateStatus = () => {
        Alert.alert(
            'Team Availability',
            'Set your team status to attract match challenges from other teams.',
            [
                { text: 'Available for Matches', onPress: () => Alert.alert('Status Updated', 'Your team is now shown as available for matches.') },
                { text: 'Not Available', onPress: () => Alert.alert('Status Updated', 'Your team is hidden from opponent search.') },
                { text: 'Cancel', style: 'cancel' },
            ]
        );
    };

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            {/* Header */}
            <View className="flex-row items-center justify-between p-4 border-b border-border bg-bgSurface">
                <View className="flex-row items-center">
                    <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                        <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                    </TouchableOpacity>
                    <Text className="text-textPrimary text-xl font-bold ml-2">Find Opponents</Text>
                </View>
                <TouchableOpacity
                    onPress={handleUpdateStatus}
                    className="flex-row items-center bg-brand/10 border border-brand/30 rounded-lg px-3 py-1.5"
                >
                    <MaterialCommunityIcons name="shield-edit" size={14} color={Colors.brandLight} />
                    <Text className="text-brandLight text-xs font-semibold ml-1">My Status</Text>
                </TouchableOpacity>
            </View>

            {/* Search + filter */}
            <View className="p-4 bg-bgSurface border-b border-border">
                <SearchBar value={search} onChangeText={setSearch} placeholder="Search teams by name..." />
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

                {!isLoading && !teams?.length && (
                    <EmptyState
                        iconName="shield-search"
                        title="No teams found"
                        subtitle="Try a different search or sport filter."
                        buttonLabel="Update My Team Status"
                        onButtonPress={handleUpdateStatus}
                    />
                )}

                {teams?.map((team: any) => (
                    <TouchableOpacity
                        key={team.id}
                        onPress={() => router.push(`/team/${team.id}` as any)}
                        className="flex-row items-center bg-bgSurface border border-border rounded-xl p-3 mb-3"
                        activeOpacity={0.7}
                    >
                        <View
                            className="w-12 h-12 rounded-full items-center justify-center mr-3"
                            style={{ backgroundColor: (team.sports?.color || Colors.brand) + '20' }}
                        >
                            <MaterialCommunityIcons
                                name={(team.sports?.icon_name || 'shield') as any}
                                size={24}
                                color={team.sports?.color || Colors.brand}
                            />
                        </View>
                        <View className="flex-1">
                            <Text className="text-textPrimary font-semibold text-base">{team.name}</Text>
                            <Text className="text-textMuted text-xs">
                                {team.sports?.name}{team.city ? ` · ${team.city}` : ''}
                            </Text>
                        </View>
                        <View className="bg-warning/10 border border-warning/30 rounded px-2 py-0.5">
                            <Text className="text-warning text-xs font-semibold">Challenge</Text>
                        </View>
                    </TouchableOpacity>
                ))}

                <View className="h-8" />
            </ScrollView>
        </SafeAreaView>
    );
}
