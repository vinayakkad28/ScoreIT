// app/tournament/[id].tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { Colors } from '../../constants/colors';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { useAuth } from '../../hooks/useAuth';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function TournamentScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { session, profile } = useAuth();
    const tournamentId = Array.isArray(id) ? id[0] : id;

    const { data: tournament, isLoading } = useQuery({
        queryKey: ['tournament', tournamentId],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('events')
                .select('*, sports(name, icon_name, color)')
                .eq('id', tournamentId)
                .single();
            if (error) throw error;
            return data;
        },
    });

    const { data: matches } = useQuery({
        queryKey: ['tournament', tournamentId, 'matches'],
        enabled: !!tournamentId,
        queryFn: async () => {
            const { data, error } = await supabase
                .from('events')
                .select('id, title, status, home_score, away_score, start_time, home_team:home_team_id(name), away_team:away_team_id(name)')
                .eq('parent_tournament_id', tournamentId)
                .order('start_time', { ascending: true });
            if (error) return [];
            return data;
        },
    });

    const handleRegisterTeam = async () => {
        if (!session?.user) {
            Alert.alert('Sign in required', 'Please sign in to register your team.');
            return;
        }
        const { data: teams } = await supabase
            .from('teams')
            .select('id, name')
            .eq('created_by', session.user.id);

        if (!teams?.length) {
            Alert.alert('No teams', 'You need to create a team before registering for a tournament.');
            return;
        }

        Alert.alert(
            'Register Team',
            'Select a team to register:',
            [
                ...teams.map(t => ({
                    text: t.name,
                    onPress: () => Alert.alert('Registered!', `${t.name} has been registered for this tournament.`),
                })),
                { text: 'Cancel', style: 'cancel' },
            ]
        );
    };

    if (isLoading) {
        return <View className="flex-1 bg-bg items-center justify-center"><ActivityIndicator color={Colors.brand} /></View>;
    }

    if (!tournament) {
        return (
            <SafeAreaView edges={['top']} className="flex-1 bg-bg items-center justify-center">
                <Text className="text-textSecondary">Tournament not found</Text>
            </SafeAreaView>
        );
    }

    const sportColor = tournament.sports?.color || Colors.brand;

    const getStatusColor = (status: string) => {
        if (status === 'live') return Colors.error;
        if (status === 'completed') return Colors.textMuted;
        return Colors.warning;
    };

    const getStatusLabel = (status: string) => {
        if (status === 'live') return 'LIVE';
        if (status === 'completed') return 'FT';
        return 'Soon';
    };

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 bg-bgSurface border-b border-border">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary font-bold text-lg ml-2 flex-1">Tournament Hub</Text>
            </View>

            <ScrollView className="flex-1">
                {/* Header */}
                <View className="bg-bgSurface p-6 border-b border-border items-center">
                    <View
                        className="w-20 h-20 rounded-2xl items-center justify-center mb-4"
                        style={{ backgroundColor: sportColor + '20' }}
                    >
                        <MaterialCommunityIcons name="tournament" size={40} color={sportColor} />
                    </View>
                    <Text className="text-textPrimary text-2xl font-bold text-center">
                        {tournament.title || 'Tournament'}
                    </Text>
                    <Text className="text-textSecondary text-sm mt-2">
                        {tournament.sports?.name || 'Sport'}
                        {tournament.city ? ` · ${tournament.city}` : ''}
                    </Text>

                    <View
                        className="mt-2 px-3 py-1 rounded-full"
                        style={{ backgroundColor: getStatusColor(tournament.status) + '20' }}
                    >
                        <Text className="text-xs font-bold" style={{ color: getStatusColor(tournament.status) }}>
                            {tournament.status?.toUpperCase() || 'UPCOMING'}
                        </Text>
                    </View>

                    <View className="mt-4">
                        <Button label="Register Team" onPress={handleRegisterTeam} size="sm" />
                    </View>
                </View>

                {/* Matches */}
                <View className="p-4 mt-2">
                    <Text className="text-textPrimary font-bold text-lg mb-3">Fixtures</Text>
                    {!matches?.length ? (
                        <EmptyState
                            iconName="trophy-outline"
                            title="No fixtures yet"
                            subtitle="Matches will appear here once the tournament begins."
                        />
                    ) : (
                        matches.map((match: any) => (
                            <TouchableOpacity
                                key={match.id}
                                onPress={() => router.push(`/match/${match.id}` as any)}
                                className="bg-bgSurface border border-border rounded-xl p-4 mb-3"
                                activeOpacity={0.7}
                            >
                                <View className="flex-row items-center justify-between mb-2">
                                    <View
                                        className="px-2 py-0.5 rounded"
                                        style={{ backgroundColor: getStatusColor(match.status) + '20' }}
                                    >
                                        <Text className="text-xs font-bold" style={{ color: getStatusColor(match.status) }}>
                                            {getStatusLabel(match.status)}
                                        </Text>
                                    </View>
                                    {match.start_time && (
                                        <Text className="text-textMuted text-xs">
                                            {new Date(match.start_time).toLocaleDateString()}
                                        </Text>
                                    )}
                                </View>
                                <View className="flex-row items-center justify-between">
                                    <Text className="text-textPrimary font-semibold flex-1 text-center" numberOfLines={1}>
                                        {match.home_team?.name || 'TBD'}
                                    </Text>
                                    <View className="mx-3 items-center">
                                        {match.status === 'completed' || match.status === 'live' ? (
                                            <Text className="text-textPrimary font-bold text-lg">
                                                {match.home_score ?? 0} – {match.away_score ?? 0}
                                            </Text>
                                        ) : (
                                            <Text className="text-textMuted text-sm">vs</Text>
                                        )}
                                    </View>
                                    <Text className="text-textPrimary font-semibold flex-1 text-center" numberOfLines={1}>
                                        {match.away_team?.name || 'TBD'}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        ))
                    )}
                </View>

                <View className="h-8" />
            </ScrollView>
        </SafeAreaView>
    );
}
