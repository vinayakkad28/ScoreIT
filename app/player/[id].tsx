// app/player/[id].tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { Avatar } from '../../components/ui/Avatar';
import { StatCard } from '../../components/ui/StatCard';
import { Colors } from '../../constants/colors';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function PlayerProfileScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const playerId = Array.isArray(id) ? id[0] : id;

    const { data: player, isLoading } = useQuery({
        queryKey: ['player', playerId],
        queryFn: async () => {
            // In a real app we might fetch from a materialized view like player_career_stats 
            // AND joined with profiles
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', playerId)
                .single();
            if (error) throw error;
            return data;
        }
    });

    if (isLoading) {
        return <View className="flex-1 bg-bg items-center justify-center"><ActivityIndicator color={Colors.brand} /></View>;
    }

    if (!player) return <View className="flex-1 bg-bg items-center justify-center"><Text className="text-white">Player not found</Text></View>;

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4">
                <TouchableOpacity onPress={() => router.back()} className="p-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary font-bold text-lg ml-2 flex-1">Athlete Passport</Text>
            </View>

            <ScrollView className="flex-1">
                <View className="items-center py-6 bg-bgSurface border-b border-border">
                    <Avatar name={player.display_name} url={player.avatar_url} size="2xl" badgeType="online" />
                    <Text className="text-textPrimary text-2xl font-bold mt-4">{player.display_name}</Text>
                    <Text className="text-brandLight text-base font-semibold mb-4">@{player.username}</Text>

                    <View className="flex-row px-4 w-full gap-2 mt-2">
                        <StatCard label="Matches" value={14} icon="whistle" />
                        <StatCard label="Goals" value={28} icon="soccer" iconColor={Colors.football} />
                        <StatCard label="Assists" value={11} icon="shoe-cleat" />
                    </View>
                </View>

                <View className="p-4 mt-2">
                    <Text className="text-textPrimary font-bold text-lg mb-4">Trophy Cabinet</Text>
                    <View className="flex-row gap-4">
                        <View className="items-center bg-bgSurface border border-border rounded-xl p-4 flex-1">
                            <MaterialCommunityIcons name="trophy" size={32} color={Colors.gold} />
                            <Text className="text-textPrimary font-semibold text-sm mt-2 text-center">Division MVP</Text>
                            <Text className="text-textMuted text-xs mt-1">2023</Text>
                        </View>
                        <View className="items-center bg-bgSurface border border-border rounded-xl p-4 flex-1">
                            <MaterialCommunityIcons name="medal" size={32} color={Colors.silver} />
                            <Text className="text-textPrimary font-semibold text-sm mt-2 text-center">Top Scorer</Text>
                            <Text className="text-textMuted text-xs mt-1">Winter Cup</Text>
                        </View>
                        <View className="items-center bg-bgSurface border border-border rounded-xl p-4 flex-1 opacity-50">
                            <MaterialCommunityIcons name="lock" size={32} color={Colors.textMuted} />
                            <Text className="text-textPrimary font-semibold text-sm mt-2 text-center">Hat-trick</Text>
                            <Text className="text-textMuted text-xs mt-1">Locked</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
