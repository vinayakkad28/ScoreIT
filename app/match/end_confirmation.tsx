import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useScoreEngine } from '../../hooks/useScoreEngine';
import { Button } from '../../components/ui/Button';

export default function MatchEndConfirmation() {
    const { homeScore, awayScore, config } = useScoreEngine();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleConfirm = async () => {
        setIsSubmitting(true);
        // Mock API call to finalize match in backend
        setTimeout(() => {
            setIsSubmitting(false);
            router.replace('/(tabs)');
        }, 1000);
    };

    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            <ScrollView contentContainerStyle={{ padding: 24, flexGrow: 1, justifyContent: 'center' }}>
                <View className="items-center mb-8">
                    <View className="w-20 h-20 rounded-full bg-surface-dark items-center justify-center border-4 border-success mb-6">
                        <MaterialCommunityIcons name="whistle" size={36} color="#22C55E" />
                    </View>
                    <Text className="text-text-primary text-3xl font-bold mb-2">Match Finished</Text>
                    <Text className="text-text-secondary text-center">
                        You are about to submit the final result for this match. This action cannot be easily undone.
                    </Text>
                </View>

                <View className="bg-surface-dark p-6 rounded-2xl border border-border-dark mb-10">
                    <Text className="text-text-secondary text-sm font-semibold uppercase text-center mb-6">Final Score</Text>

                    <View className="flex-row justify-between items-center">
                        <View className="items-center flex-1">
                            <Text className="text-text-primary text-lg font-bold mb-2 text-center" numberOfLines={1}>Arsenal</Text>
                            <Text className="text-text-primary text-5xl font-bold">{homeScore}</Text>
                        </View>

                        <View className="items-center justify-center px-4">
                            <Text className="text-text-muted text-2xl font-bold font-mono">-</Text>
                        </View>

                        <View className="items-center flex-1">
                            <Text className="text-text-primary text-lg font-bold mb-2 text-center" numberOfLines={1}>Man Utd</Text>
                            <Text className="text-text-primary text-5xl font-bold">{awayScore}</Text>
                        </View>
                    </View>
                </View>

                <Button
                    variant="primary"
                    size="lg"
                    className="w-full mb-4"
                    onPress={handleConfirm}
                    isLoading={isSubmitting}
                >
                    Confirm Final Result
                </Button>

                <Button
                    variant="ghost"
                    className="w-full"
                    onPress={() => router.back()}
                    disabled={isSubmitting}
                >
                    Cancel & Return to Scoring
                </Button>
            </ScrollView>
        </SafeAreaView>
    );
}
