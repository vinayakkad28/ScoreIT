import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { useScoreEngine } from '../../stores/scoreEngine';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../constants/colors';

export default function ScoringCenterScreen() {
    const router = useRouter();
    const { activeMatchId, sportConfig } = useScoreEngine();

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="p-4 bg-bgSurface border-b border-border">
                <Text className="text-textPrimary text-2xl font-bold">Scoring Center</Text>
            </View>
            <ScrollView className="flex-1 p-4">

                {activeMatchId ? (
                    <Card className="p-5 mb-6 border-brand/30" style={{ backgroundColor: `${Colors.brand}10` }}>
                        <View className="flex-row items-center mb-3">
                            <MaterialCommunityIcons name="radiobox-marked" size={20} color={Colors.danger} />
                            <Text className="text-textPrimary font-bold text-lg ml-2">Active Match Found</Text>
                        </View>
                        <Text className="text-textSecondary mb-4">You have an ongoing {sportConfig?.name} match that you are actively scoring.</Text>
                        <Button
                            label="Resume Scoring"
                            onPress={() => router.push(`/match/live/${activeMatchId}`)}
                            variant="primary"
                            leftIcon={<MaterialCommunityIcons name="play" size={18} color="#fff" />}
                        />
                    </Card>
                ) : (
                    <View className="mb-6">
                        <Text className="text-textSecondary text-sm mb-4">Select an action to begin:</Text>

                        <Card variant="elevated" onPress={() => router.push('/match/create')} className="p-5 mb-4 border border-border">
                            <View className="w-12 h-12 rounded-full items-center justify-center mb-4" style={{ backgroundColor: `${Colors.brand}1A` }}>
                                <MaterialCommunityIcons name="plus" size={28} color={Colors.brand} />
                            </View>
                            <Text className="text-textPrimary font-bold text-lg mb-1">Create New Match</Text>
                            <Text className="text-textSecondary text-sm">Start a new match from scratch and score it live.</Text>
                        </Card>

                        <Card variant="elevated" onPress={() => router.push('/tournament/create')} className="p-5 mb-4 border border-border">
                            <View className="w-12 h-12 rounded-full items-center justify-center mb-4" style={{ backgroundColor: `${Colors.success}1A` }}>
                                <MaterialCommunityIcons name="tournament" size={28} color={Colors.success} />
                            </View>
                            <Text className="text-textPrimary font-bold text-lg mb-1">Create Tournament</Text>
                            <Text className="text-textSecondary text-sm">Organize a knockout or league tournament.</Text>
                        </Card>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}
