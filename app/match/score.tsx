import React, { useEffect, useState } from 'react';
import { View, SafeAreaView, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScoringInterface } from '../../components/scoring/ScoringInterface';
import { useScoreEngine } from '../../hooks/useScoreEngine';
import { footballConfig } from '../../sports/football'; // Replace with DB fetch later

export default function LiveScoringScreen() {
    const { id } = useLocalSearchParams();
    const { initEngine, config, offlineQueue, syncQueue, nextPeriod } = useScoreEngine();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mock DB fetch for match and sport config
        setTimeout(() => {
            // In reality we'd fetch the event, see it's football, and load the football config
            initEngine(footballConfig, 0, 0, 1);
            setLoading(false);
        }, 500);
    }, [id, initEngine]);

    useEffect(() => {
        // Setup interval to periodically try to sync offline queue if network is available
        const interval = setInterval(() => {
            if (offlineQueue.length > 0) {
                syncQueue();
            }
        }, 10000);
        return () => clearInterval(interval);
    }, [offlineQueue, syncQueue]);

    if (loading) {
        return (
            <View className="flex-1 items-center justify-center bg-background-dark">
                <ActivityIndicator size="large" color="#3B82F6" />
                <Text className="text-text-secondary mt-4">Loading match engine...</Text>
            </View>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            {/* Custom Header for Scoring */}
            <View className="flex-row items-center justify-between px-4 py-3 bg-surface-dark border-b border-border-dark">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="close" size={24} color="#ffffff" />
                </TouchableOpacity>

                <View className="items-center">
                    <Text className="text-text-primary font-bold text-lg">Live Scoring</Text>
                    {offlineQueue.length > 0 ? (
                        <View className="flex-row items-center">
                            <MaterialCommunityIcons name="cloud-sync-outline" size={12} color="#F59E0B" />
                            <Text className="text-warning text-xs ml-1">{offlineQueue.length} pending sync</Text>
                        </View>
                    ) : (
                        <View className="flex-row items-center">
                            <MaterialCommunityIcons name="cloud-check-outline" size={12} color="#22C55E" />
                            <Text className="text-success text-xs ml-1">Synced</Text>
                        </View>
                    )}
                </View>

                <TouchableOpacity
                    className="p-2 bg-danger/20 rounded-md"
                    onPress={() => router.push('/match/end_confirmation')}
                >
                    <Text className="text-danger font-semibold">End Match</Text>
                </TouchableOpacity>
            </View>

            <ScoringInterface />
        </SafeAreaView>
    );
}
