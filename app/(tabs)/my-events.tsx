import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { router } from 'expo-router';

export default function MyEventsScreen() {
    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            <View className="px-4 py-4 border-b border-border-dark">
                <Text className="text-text-primary text-2xl font-bold">My Events</Text>
            </View>

            <View className="flex-row border-b border-border-dark bg-surface-dark">
                <TouchableOpacity className="flex-1 p-4 border-b-2 border-primary-light">
                    <Text className="text-primary-light font-bold text-center">Scorekeeper</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-1 p-4 border-b-2 border-transparent">
                    <Text className="text-text-secondary font-medium text-center">Following</Text>
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1 p-4">
                <View className="flex-row justify-between items-center mb-4">
                    <Text className="text-text-primary text-lg font-bold">Assigned Matches</Text>
                </View>

                <TouchableOpacity
                    className="mb-4"
                    activeOpacity={0.8}
                    onPress={() => router.push({ pathname: '/match/score', params: { id: 'mock-live-1' } })}
                >
                    <Card className="p-4 border border-primary-light/50 bg-primary-light/5">
                        <View className="flex-row justify-between items-center mb-3">
                            <View className="flex-row items-center">
                                <MaterialCommunityIcons name="clipboard-check" size={16} color="#3B82F6" className="mr-2" />
                                <Text className="text-primary-light font-semibold text-xs uppercase">Primary Scorekeeper</Text>
                            </View>
                            <Badge variant="live">LIVE NOW</Badge>
                        </View>

                        <View className="flex-row justify-between items-center mb-3">
                            <Text className="text-text-primary font-bold text-lg">Arsenal vs Man Utd</Text>
                        </View>

                        <View className="flex-row items-center justify-between">
                            <Text className="text-text-secondary text-sm">Premier League</Text>
                            <View className="flex-row items-center bg-primary rounded-md px-3 py-1.5">
                                <Text className="text-white font-medium mr-1">Resume</Text>
                                <MaterialCommunityIcons name="arrow-right" size={16} color="#fff" />
                            </View>
                        </View>
                    </Card>
                </TouchableOpacity>

                <TouchableOpacity
                    className="mb-4"
                    activeOpacity={0.8}
                >
                    <Card className="p-4">
                        <View className="flex-row justify-between items-center mb-3">
                            <View className="flex-row items-center">
                                <MaterialCommunityIcons name="clipboard-outline" size={16} color="#94A3B8" className="mr-2" />
                                <Text className="text-text-secondary font-semibold text-xs uppercase">Assigned</Text>
                            </View>
                            <Text className="text-text-secondary text-xs">Tomorrow, 14:00</Text>
                        </View>
                        <View className="flex-row justify-between items-center mb-3">
                            <Text className="text-text-primary font-bold text-lg">Real Madrid vs Barca</Text>
                        </View>
                    </Card>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}
