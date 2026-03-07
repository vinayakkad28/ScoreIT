// app/team/[id].tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../constants/colors';
import { useAuth } from '../../hooks/useAuth';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function TeamProfileScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { session } = useAuth();
    const queryClient = useQueryClient();
    const teamId = Array.isArray(id) ? id[0] : id;

    const { data: team, isLoading } = useQuery({
        queryKey: ['team', teamId],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('teams')
                .select('*, sports(name, icon_name, color)')
                .eq('id', teamId)
                .single();
            if (error) throw error;
            return data;
        },
    });

    const { data: roster } = useQuery({
        queryKey: ['team', teamId, 'roster'],
        enabled: !!teamId,
        queryFn: async () => {
            const { data, error } = await supabase
                .from('roster_members')
                .select('*, profiles(id, display_name, username, avatar_url)')
                .eq('team_id', teamId)
                .eq('is_active', true);
            if (error) return [];
            return data;
        },
    });

    const { data: matches } = useQuery({
        queryKey: ['team', teamId, 'matches'],
        enabled: !!teamId,
        queryFn: async () => {
            const { data, error } = await supabase
                .from('events')
                .select('id, title, status, home_score, away_score, start_time, sports(name, icon_name, color), home_team:home_team_id(name), away_team:away_team_id(name)')
                .or(`home_team_id.eq.${teamId},away_team_id.eq.${teamId}`)
                .order('start_time', { ascending: false })
                .limit(5);
            if (error) return [];
            return data;
        },
    });

    const { data: isFollowing } = useQuery({
        queryKey: ['follows', 'team', teamId, session?.user?.id],
        enabled: !!teamId && !!session?.user?.id,
        queryFn: async () => {
            const { data } = await supabase
                .from('follows')
                .select('user_id')
                .eq('user_id', session!.user.id)
                .eq('entity_type', 'team')
                .eq('entity_id', teamId)
                .maybeSingle();
            return !!data;
        },
    });

    const followMutation = useMutation({
        mutationFn: async () => {
            if (!session?.user?.id) throw new Error('Not authenticated');
            if (isFollowing) {
                await supabase
                    .from('follows')
                    .delete()
                    .eq('user_id', session.user.id)
                    .eq('entity_type', 'team')
                    .eq('entity_id', teamId);
            } else {
                await supabase
                    .from('follows')
                    .upsert({ user_id: session.user.id, entity_type: 'team', entity_id: teamId });
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['follows', 'team', teamId] });
        },
        onError: (err: any) => {
            Alert.alert('Error', err.message);
        },
    });

    if (isLoading) {
        return <View className="flex-1 bg-bg items-center justify-center"><ActivityIndicator color={Colors.brand} /></View>;
    }

    if (!team) {
        return (
            <SafeAreaView edges={['top']} className="flex-1 bg-bg items-center justify-center">
                <Text className="text-textSecondary">Team not found</Text>
            </SafeAreaView>
        );
    }

    const sportColor = team.sports?.color || Colors.brand;

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 bg-bgSurface border-b border-border">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary font-bold text-lg ml-2 flex-1">Team Profile</Text>
            </View>

            <ScrollView className="flex-1">
                {/* Team header */}
                <View className="items-center py-6 bg-bgSurface border-b border-border">
                    <View
                        className="w-20 h-20 rounded-2xl items-center justify-center mb-4"
                        style={{ backgroundColor: sportColor + '20' }}
                    >
                        <MaterialCommunityIcons
                            name={(team.sports?.icon_name || 'shield') as any}
                            size={40}
                            color={sportColor}
                        />
                    </View>
                    <Text className="text-textPrimary text-2xl font-bold text-center">{team.name}</Text>
                    {team.short_name && (
                        <Text className="text-textMuted text-sm mt-0.5">{team.short_name}</Text>
                    )}
                    <Text className="text-textSecondary text-sm mt-1 mb-4">
                        {team.sports?.name || 'Sport'}{team.city ? ` · ${team.city}` : ''}
                    </Text>

                    {session?.user && (
                        <Button
                            label={isFollowing ? 'Following' : 'Follow Team'}
                            onPress={() => followMutation.mutate()}
                            variant={isFollowing ? 'outline' : 'primary'}
                            size="sm"
                            isLoading={followMutation.isPending}
                            leftIcon={
                                <MaterialCommunityIcons
                                    name={isFollowing ? 'check' : 'plus'}
                                    size={16}
                                    color={isFollowing ? Colors.textPrimary : '#fff'}
                                />
                            }
                        />
                    )}
                </View>

                {/* Roster */}
                <View className="p-4 mt-2">
                    <Text className="text-textPrimary font-bold text-lg mb-3">
                        Roster {roster?.length ? `(${roster.length})` : ''}
                    </Text>
                    {roster && roster.length > 0 ? (
                        roster.map((member: any) => (
                            <TouchableOpacity
                                key={member.user_id}
                                onPress={() => router.push(`/player/${member.user_id}` as any)}
                                className="flex-row items-center bg-bgSurface border border-border rounded-xl p-3 mb-2"
                                activeOpacity={0.7}
                            >
                                <Avatar
                                    name={member.profiles?.display_name || member.name || 'Player'}
                                    url={member.profiles?.avatar_url}
                                    size="sm"
                                />
                                <View className="flex-1 ml-3">
                                    <Text className="text-textPrimary font-semibold">
                                        {member.profiles?.display_name || member.name || 'Player'}
                                    </Text>
                                    <Text className="text-textMuted text-xs">
                                        {member.position || 'Player'}
                                        {member.jersey_number ? ` · #${member.jersey_number}` : ''}
                                    </Text>
                                </View>
                                <MaterialCommunityIcons name="chevron-right" size={18} color={Colors.textMuted} />
                            </TouchableOpacity>
                        ))
                    ) : (
                        <View className="bg-bgSurface border border-border rounded-xl p-6 items-center">
                            <MaterialCommunityIcons name="account-group-outline" size={36} color={Colors.textMuted} />
                            <Text className="text-textSecondary text-sm mt-2">No roster members yet</Text>
                        </View>
                    )}
                </View>

                {/* Recent matches */}
                {matches && matches.length > 0 && (
                    <View className="p-4 mt-2">
                        <Text className="text-textPrimary font-bold text-lg mb-3">Recent Matches</Text>
                        {matches.map((match: any) => {
                            const isHome = match.home_team?.name === team.name;
                            const result = match.status === 'completed'
                                ? isHome
                                    ? match.home_score > match.away_score ? 'W' : match.home_score < match.away_score ? 'L' : 'D'
                                    : match.away_score > match.home_score ? 'W' : match.away_score < match.home_score ? 'L' : 'D'
                                : null;
                            const resultColor = result === 'W' ? Colors.success : result === 'L' ? Colors.error : Colors.textMuted;

                            return (
                                <TouchableOpacity
                                    key={match.id}
                                    onPress={() => router.push(`/match/${match.id}` as any)}
                                    className="flex-row items-center bg-bgSurface border border-border rounded-xl p-3 mb-2"
                                    activeOpacity={0.7}
                                >
                                    <View className="flex-1">
                                        <Text className="text-textPrimary text-sm font-semibold" numberOfLines={1}>
                                            {match.home_team?.name || 'Home'} vs {match.away_team?.name || 'Away'}
                                        </Text>
                                        <Text className="text-textMuted text-xs mt-0.5">
                                            {match.sports?.name}
                                            {match.status === 'completed' && match.home_score != null
                                                ? ` · ${match.home_score} – ${match.away_score}`
                                                : match.status === 'live' ? ' · LIVE' : ''}
                                        </Text>
                                    </View>
                                    {result && (
                                        <View
                                            className="w-8 h-8 rounded-full items-center justify-center ml-3"
                                            style={{ backgroundColor: resultColor + '20' }}
                                        >
                                            <Text className="font-bold text-sm" style={{ color: resultColor }}>{result}</Text>
                                        </View>
                                    )}
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                )}

                <View className="h-8" />
            </ScrollView>
        </SafeAreaView>
    );
}
