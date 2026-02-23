import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export default function MatchDetailScreen() {
    const { id } = useLocalSearchParams();

    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            {/* Header */}
            <View className="flex-row items-center justify-between px-4 py-3 border-b border-border-dark">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color="#ffffff" />
                </TouchableOpacity>
                <Text className="text-text-primary font-semibold">Match Center</Text>
                <TouchableOpacity className="p-2 -mr-2">
                    <MaterialCommunityIcons name="share-variant" size={24} color="#ffffff" />
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1">
                {/* Scoreboard Section */}
                <View className="bg-surface-dark px-6 py-8 border-b border-border-dark">
                    <View className="flex-row justify-center items-center mb-6">
                        <Badge variant="live">72' LIVE</Badge>
                    </View>

                    <View className="flex-row justify-between items-center">
                        <View className="items-center flex-1">
                            <View className="w-16 h-16 rounded-full bg-surface-dark2 items-center justify-center border border-border-dark mb-3">
                                <MaterialCommunityIcons name="shield-half-full" size={32} color="#3B82F6" />
                            </View>
                            <Text className="text-text-primary font-bold text-lg text-center">Arsenal</Text>
                        </View>

                        <View className="items-center justify-center px-6">
                            <Text className="text-text-primary text-5xl font-bold font-mono tracking-widest">
                                2 - 1
                            </Text>
                        </View>

                        <View className="items-center flex-1">
                            <View className="w-16 h-16 rounded-full bg-surface-dark2 items-center justify-center border border-border-dark mb-3">
                                <MaterialCommunityIcons name="shield-half-full" size={32} color="#EF4444" />
                            </View>
                            <Text className="text-text-primary font-bold text-lg text-center">Man Utd</Text>
                        </View>
                    </View>
                </View>

                {/* Tabs */}
                <View className="flex-row border-b border-border-dark bg-surface-dark">
                    <TouchableOpacity className="flex-1 p-4 border-b-2 border-primary-light">
                        <Text className="text-primary-light font-bold text-center">Timeline</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="flex-1 p-4 border-b-2 border-transparent">
                        <Text className="text-text-secondary font-medium text-center">Stats</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="flex-1 p-4 border-b-2 border-transparent">
                        <Text className="text-text-secondary font-medium text-center">Lineups</Text>
                    </TouchableOpacity>
                </View>

                {/* Timeline Content */}
                <View className="p-6">
                    {/* Mock Timeline Event */}
                    <View className="flex-row items-start mb-6 w-full">
                        <View className="flex-1 items-end pr-4">
                            <Text className="text-text-primary font-bold">Saka</Text>
                            <Text className="text-text-secondary text-xs">Assist: Odegaard</Text>
                        </View>
                        <View className="w-12 items-center justify-center">
                            <View className="w-8 h-8 rounded-full bg-surface-dark border border-border-dark items-center justify-center z-10">
                                <MaterialCommunityIcons name="soccer" size={16} color="#22C55E" />
                            </View>
                            <View className="absolute top-8 w-px h-16 bg-border-dark" />
                        </View>
                        <View className="flex-1 pl-4 pt-1">
                            <Text className="text-text-secondary font-bold font-mono">24'</Text>
                        </View>
                    </View>

                    {/* Another Mock Event */}
                    <View className="flex-row items-start mb-6 w-full">
                        <View className="flex-1 items-end pr-4 pt-1">
                            <Text className="text-text-secondary font-bold font-mono">41'</Text>
                        </View>
                        <View className="w-12 items-center justify-center">
                            <View className="w-8 h-8 rounded-full bg-surface-dark border border-border-dark items-center justify-center z-10">
                                <MaterialCommunityIcons name="card" size={16} color="#EAB308" />
                            </View>
                            <View className="absolute top-8 w-px h-16 bg-border-dark" />
                        </View>
                        <View className="flex-1 pl-4">
                            <Text className="text-text-primary font-bold">Casemiro</Text>
                            <Text className="text-text-secondary text-xs">Foul</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Float score button for scorekeepers ONLY (would be conditional based on role and assignment) */}
            <View className="p-4 bg-background-dark border-t border-border-dark">
                <Button
                    onPress={() => router.push({ pathname: '/match/score', params: { id } })}
                    variant="primary"
                    leftIcon={<MaterialCommunityIcons name="clipboard-edit-outline" size={20} color="#fff" className="mr-2" />}
                >
                    Score Match
                </Button>
            </View>
        </SafeAreaView>
    );
}
