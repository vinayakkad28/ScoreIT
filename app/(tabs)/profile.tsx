import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuth } from '../../hooks/useAuth';
import { Avatar } from '../../components/ui/Avatar';
import { StatCard } from '../../components/ui/StatCard';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../constants/colors';

export default function ProfileScreen() {
    const { profile, signOut } = useAuth();
    const router = useRouter();

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="p-4 bg-bgSurface border-b border-border flex-row justify-between items-center">
                <Text className="text-textPrimary text-2xl font-bold">Profile</Text>
                <TouchableOpacity onPress={() => router.push('/settings')}>
                    <MaterialCommunityIcons name="cog-outline" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1">
                <View className="items-center py-6 bg-bgSurface border-b border-border">
                    <Avatar name={profile?.display_name || "User"} url={profile?.avatar_url} size="xl" />
                    <Text className="text-textPrimary text-xl font-bold mt-4">{profile?.display_name}</Text>
                    <Text className="text-textSecondary text-sm mb-4">@{profile?.username}</Text>

                    <View className="flex-row gap-4 px-6 w-full mt-2">
                        <StatCard label="Matches" value={profile?.total_matches_scored || 0} icon="whistle" />
                        <StatCard label="Reputation" value={profile?.reputation_score || 0} icon="star-circle-outline" />
                    </View>
                </View>

                <View className="p-4 mt-2">
                    <TouchableOpacity className="flex-row items-center justify-between p-4 bg-bgSurface rounded-lg border border-border mb-2" onPress={() => router.push(`/player/${profile?.id}`)}>
                        <View className="flex-row items-center">
                            <MaterialCommunityIcons name="card-account-details-outline" size={24} color={Colors.brand} />
                            <Text className="text-textPrimary font-semibold ml-3">My Athlete Card</Text>
                        </View>
                        <MaterialCommunityIcons name="chevron-right" size={24} color={Colors.textMuted} />
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center justify-between p-4 bg-bgSurface rounded-lg border border-border mb-2" onPress={signOut}>
                        <View className="flex-row items-center">
                            <MaterialCommunityIcons name="logout" size={24} color={Colors.danger} />
                            <Text className="text-danger font-semibold ml-3">Sign Out</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
