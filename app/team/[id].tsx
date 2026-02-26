// app/team/[id].tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '../../lib/supabase';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../constants/colors';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function TeamProfileScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const teamId = Array.isArray(id) ? id[0] : id;

    const { data: team, isLoading } = useQuery({
        queryKey: ['team', teamId],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('teams')
                .select('*, sports(*)')
                .eq('id', teamId)
                .single();
            if (error) throw error;
            return data;
        }
    });

    if (isLoading) {
        return <View className="flex-1 bg-bg items-center justify-center"><ActivityIndicator color={Colors.brand} /></View>;
    }

    if (!team) return <View className="flex-1 bg-bg items-center justify-center"><Text className="text-white">Team not found</Text></View>;

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4">
                <TouchableOpacity onPress={() => router.back()} className="p-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary font-bold text-lg ml-2 flex-1">Team Profile</Text>
            </View>

            <ScrollView className="flex-1">
                <View className="items-center py-6 bg-bgSurface border-b border-border">
                    <Avatar name={team.name} url={team.logo_url} size="xl" />
                    <Text className="text-textPrimary text-2xl font-bold mt-4 text-center">{team.name}</Text>
                    <Text className="text-textSecondary text-sm mb-4">{team.city || 'Global'} • {team.sports?.name || 'Sport'}</Text>

                    <Button label="Follow Team" onPress={() => { }} variant="outline" size="sm" leftIcon={<MaterialCommunityIcons name="plus" size={16} color={Colors.textPrimary} />} />
                </View>

                <View className="p-4 mt-2">
                    <Text className="text-textPrimary font-bold text-base mb-4">Roster</Text>
                    <Text className="text-textSecondary text-sm italic">Roster integration coming soon.</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
