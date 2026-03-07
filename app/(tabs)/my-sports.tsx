// app/(tabs)/my-sports.tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import { Sports } from '../../constants/sports';
import { Colors } from '../../constants/colors';
import { EmptyState } from '../../components/ui/EmptyState';

export default function MySportsScreen() {
    const router = useRouter();
    const { session, profile } = useAuth();
    const queryClient = useQueryClient();

    const preferredSports: string[] = profile?.preferred_sports ?? [];

    const { data: teams, isLoading: teamsLoading } = useQuery({
        queryKey: ['my-teams', session?.user?.id],
        enabled: !!session?.user?.id,
        queryFn: async () => {
            const { data, error } = await supabase
                .from('roster_members')
                .select('team_id, teams(id, name, city, sports(name, icon_name, color))')
                .eq('user_id', session!.user.id)
                .eq('is_active', true);
            if (error) return [];
            return data;
        },
    });

    const updateSportsMutation = useMutation({
        mutationFn: async (sports: string[]) => {
            if (!session?.user?.id) return;
            const { error } = await supabase
                .from('profiles')
                .update({ preferred_sports: sports })
                .eq('id', session.user.id);
            if (error) throw error;
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['profile'] }),
        onError: (err: any) => Alert.alert('Error', err.message),
    });

    const removeSport = (slug: string) => {
        updateSportsMutation.mutate(preferredSports.filter(s => s !== slug));
    };

    const addSport = () => {
        const allSports = Object.values(Sports);
        const available = allSports.filter(s => !preferredSports.includes(s.slug));
        if (!available.length) {
            Alert.alert('All sports added', 'You are following all available sports.');
            return;
        }
        Alert.alert(
            'Add Sport',
            'Select a sport to follow:',
            [
                ...available.slice(0, 8).map(s => ({
                    text: s.name,
                    onPress: () => updateSportsMutation.mutate([...preferredSports, s.slug]),
                })),
                { text: 'Cancel', style: 'cancel' },
            ]
        );
    };

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="p-4 bg-bgSurface border-b border-border">
                <Text className="text-textPrimary text-2xl font-bold">My Sports</Text>
            </View>

            <ScrollView className="flex-1">
                {/* Followed Sports */}
                <View className="p-4 mt-2">
                    <View className="flex-row justify-between items-center mb-3">
                        <Text className="text-textPrimary font-bold text-lg">Followed Sports</Text>
                        <TouchableOpacity onPress={addSport} className="flex-row items-center">
                            <MaterialCommunityIcons name="plus-circle-outline" size={20} color={Colors.brandLight} />
                            <Text className="text-brandLight text-sm font-semibold ml-1">Add</Text>
                        </TouchableOpacity>
                    </View>

                    {preferredSports.length === 0 ? (
                        <View className="bg-bgSurface border border-border rounded-xl p-4 items-center">
                            <MaterialCommunityIcons name="star-outline" size={32} color={Colors.textMuted} />
                            <Text className="text-textSecondary text-sm mt-2">No sports followed yet</Text>
                            <TouchableOpacity onPress={addSport} className="mt-3">
                                <Text className="text-brandLight text-sm font-semibold">Add your first sport</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <View className="flex-row flex-wrap gap-2">
                            {preferredSports.map(slug => {
                                const sport = Sports[slug as keyof typeof Sports];
                                if (!sport) return null;
                                return (
                                    <View
                                        key={slug}
                                        className="flex-row items-center rounded-full px-3 py-2 border"
                                        style={{ backgroundColor: sport.color + '15', borderColor: sport.color + '40' }}
                                    >
                                        <MaterialCommunityIcons
                                            name={sport.icon as any}
                                            size={16}
                                            color={sport.color}
                                        />
                                        <Text className="text-sm font-semibold ml-1.5" style={{ color: sport.color }}>
                                            {sport.name}
                                        </Text>
                                        <TouchableOpacity onPress={() => removeSport(slug)} className="ml-2">
                                            <MaterialCommunityIcons name="close-circle" size={16} color={sport.color + '99'} />
                                        </TouchableOpacity>
                                    </View>
                                );
                            })}
                        </View>
                    )}
                </View>

                {/* Team memberships */}
                <View className="p-4 mt-2">
                    <Text className="text-textPrimary font-bold text-lg mb-3">My Teams</Text>
                    {teamsLoading ? (
                        <ActivityIndicator color={Colors.brand} />
                    ) : !teams?.length ? (
                        <EmptyState
                            iconName="shield-outline"
                            title="No team memberships"
                            subtitle="Join or create a team to see it here."
                            buttonLabel="Find Teams"
                            onButtonPress={() => router.push('/discover/opponents' as any)}
                        />
                    ) : (
                        teams.map((member: any) => {
                            const team = member.teams;
                            if (!team) return null;
                            const sportColor = team.sports?.color || Colors.brand;
                            return (
                                <TouchableOpacity
                                    key={member.team_id}
                                    onPress={() => router.push(`/team/${member.team_id}` as any)}
                                    className="flex-row items-center bg-bgSurface border border-border rounded-xl p-3 mb-2"
                                    activeOpacity={0.7}
                                >
                                    <View
                                        className="w-10 h-10 rounded-full items-center justify-center mr-3"
                                        style={{ backgroundColor: sportColor + '20' }}
                                    >
                                        <MaterialCommunityIcons
                                            name={(team.sports?.icon_name || 'shield') as any}
                                            size={20}
                                            color={sportColor}
                                        />
                                    </View>
                                    <View className="flex-1">
                                        <Text className="text-textPrimary font-semibold">{team.name}</Text>
                                        <Text className="text-textMuted text-xs">
                                            {team.sports?.name}{team.city ? ` · ${team.city}` : ''}
                                        </Text>
                                    </View>
                                    <MaterialCommunityIcons name="chevron-right" size={18} color={Colors.textMuted} />
                                </TouchableOpacity>
                            );
                        })
                    )}
                </View>

                <View className="h-8" />
            </ScrollView>
        </SafeAreaView>
    );
}
