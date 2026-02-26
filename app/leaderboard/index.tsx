// app/leaderboard/index.tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LeaderboardRow } from '../../components/ui/LeaderboardRow';
import { Colors } from '../../constants/colors';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function LeaderboardScreen() {
    const router = useRouter();

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary text-xl font-bold ml-2">Global Rankings</Text>
            </View>
            <ScrollView className="flex-1 pt-2">
                <LeaderboardRow rank={1} name="Alex Chen" city="New York" primaryStat="124" statLabel="Goals" trend="up" />
                <LeaderboardRow rank={2} name="Maria Garcia" city="Madrid" primaryStat="118" statLabel="Goals" trend="down" />
                <LeaderboardRow rank={3} name="David Smith" city="London" primaryStat="105" statLabel="Goals" trend="same" />
                <LeaderboardRow rank={4} name="You" city="Local" primaryStat="42" statLabel="Goals" trend="up" isCurrentUser />
                <LeaderboardRow rank={5} name="Kenji Sato" city="Tokyo" primaryStat="38" statLabel="Goals" trend="new" />
            </ScrollView>
        </SafeAreaView>
    );
}
