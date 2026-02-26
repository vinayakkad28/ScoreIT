import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState } from '../../components/ui/EmptyState';
import { useRouter } from 'expo-router';

export default function MySportsScreen() {
    const router = useRouter();
    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="p-4 bg-bgSurface border-b border-border">
                <Text className="text-textPrimary text-2xl font-bold">My Sports</Text>
            </View>
            <ScrollView className="flex-1">
                <EmptyState
                    iconName="star-outline"
                    title="No favorites yet"
                    subtitle="Follow teams, players, and tournaments to see their updates here."
                    buttonLabel="Discover"
                    onButtonPress={() => router.push('/(tabs)/explore')}
                />
            </ScrollView>
        </SafeAreaView>
    );
}
