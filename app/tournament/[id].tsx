// app/tournament/[id].tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { Colors } from '../../constants/colors';
import { Button } from '../../components/ui/Button';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function TournamentScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const tournamentId = Array.isArray(id) ? id[0] : id;

    const { data: tournament, isLoading } = useQuery({
        queryKey: ['tournament', tournamentId],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('events')
                .select('*, sports(*)')
                .eq('id', tournamentId)
                .single();
            if (error) throw error;
            return data;
        }
    });

    if (isLoading) {
        return <View className="flex-1 bg-bg items-center justify-center"><ActivityIndicator color={Colors.brand} /></View>;
    }

    if (!tournament) return <View className="flex-1 bg-bg items-center justify-center"><Text className="text-white">Tournament not found</Text></View>;

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 bg-bgSurface border-b border-border">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary font-bold text-lg ml-2 flex-1">Tournament Hub</Text>
            </View>

            <ScrollView className="flex-1">
                <View className="bg-bgSurface p-6 border-b border-border mb-4 items-center">
                    <View className="w-20 h-20 bg-brand/10 rounded-2xl items-center justify-center mb-4">
                        <MaterialCommunityIcons name="tournament" size={40} color={Colors.brand} />
                    </View>
                    <Text className="text-textPrimary text-2xl font-bold text-center">Summer Cup 2026</Text>
                    <Text className="text-textSecondary mt-2">16 Teams • Football</Text>
                    <View className="mt-4"><Button label="Register Team" onPress={() => { }} size="sm" /></View>
                </View>

                <View className="px-4 py-2">
                    <Text className="text-textPrimary font-bold mb-4">Groups</Text>
                    <Text className="text-textSecondary italic">Standings will appear here once matches begin.</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
