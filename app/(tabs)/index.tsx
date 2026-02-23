import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useAuth } from '../../hooks/useAuth';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function HomeScreen() {
    const { profile } = useAuth();

    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
                {/* Header */}
                <View className="flex-row justify-between items-center mb-8">
                    <View>
                        <Text className="text-text-secondary text-sm font-medium uppercase tracking-wider mb-1">
                            Welcome back
                        </Text>
                        <Text className="text-text-primary text-2xl font-bold">
                            {profile?.display_name || 'User'}
                        </Text>
                    </View>
                    <TouchableOpacity
                        className="w-10 h-10 rounded-full bg-surface-dark items-center justify-center border border-border-dark"
                        onPress={() => router.push('/(tabs)/profile')}
                    >
                        <MaterialCommunityIcons name="account" size={24} color="#94A3B8" />
                    </TouchableOpacity>
                </View>

                {/* Live Now Section */}
                <View className="mb-8">
                    <View className="flex-row justify-between items-center mb-4">
                        <View className="flex-row items-center">
                            <View className="w-2 h-2 rounded-full bg-live mr-2" />
                            <Text className="text-text-primary text-lg font-bold">LIVE NOW</Text>
                        </View>
                        <TouchableOpacity onPress={() => router.push('/(tabs)/explore')}>
                            <Text className="text-accent font-medium">See All</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="overflow-visible">
                        {/* Mock Live Match Card */}
                        <TouchableOpacity
                            className="mr-4 w-72"
                            activeOpacity={0.8}
                            onPress={() => router.push({ pathname: '/event/[id]', params: { id: 'mock-live-1' } })}
                        >
                            <Card elevated className="p-4 border-l-4 border-l-live">
                                <View className="flex-row justify-between items-center mb-4">
                                    <Text className="text-text-secondary font-semibold text-xs uppercase">Premier League</Text>
                                    <Badge variant="live">72'</Badge>
                                </View>

                                <View className="flex-col gap-3">
                                    <View className="flex-row justify-between items-center">
                                        <View className="flex-row items-center">
                                            <MaterialCommunityIcons name="shield-half-full" size={20} color="#3B82F6" className="mr-2" />
                                            <Text className="text-text-primary font-bold text-[16px]">Arsenal</Text>
                                        </View>
                                        <Text className="text-text-primary font-bold text-[20px]">2</Text>
                                    </View>

                                    <View className="flex-row justify-between items-center">
                                        <View className="flex-row items-center">
                                            <MaterialCommunityIcons name="shield-half-full" size={20} color="#EF4444" className="mr-2" />
                                            <Text className="text-text-primary font-bold text-[16px]">Man Utd</Text>
                                        </View>
                                        <Text className="text-text-primary font-bold text-[20px]">1</Text>
                                    </View>
                                </View>
                            </Card>
                        </TouchableOpacity>

                        {/* Mock Live Match Card 2 */}
                        <TouchableOpacity
                            className="mr-4 w-72"
                            activeOpacity={0.8}
                            onPress={() => router.push({ pathname: '/event/[id]', params: { id: 'mock-live-2' } })}
                        >
                            <Card elevated className="p-4 border-l-4 border-l-live">
                                <View className="flex-row justify-between items-center mb-4">
                                    <Text className="text-text-secondary font-semibold text-xs uppercase">NBA Finals</Text>
                                    <Badge variant="live">Q4 2:15</Badge>
                                </View>
                                <View className="flex-col gap-3">
                                    <View className="flex-row justify-between items-center">
                                        <View className="flex-row items-center">
                                            <MaterialCommunityIcons name="basketball" size={20} color="#EAB308" className="mr-2" />
                                            <Text className="text-text-primary font-bold text-[16px]">Lakers</Text>
                                        </View>
                                        <Text className="text-text-primary font-bold text-[20px]">104</Text>
                                    </View>
                                    <View className="flex-row justify-between items-center">
                                        <View className="flex-row items-center">
                                            <MaterialCommunityIcons name="basketball" size={20} color="#22C55E" className="mr-2" />
                                            <Text className="text-text-primary font-bold text-[16px]">Celtics</Text>
                                        </View>
                                        <Text className="text-text-primary font-bold text-[20px]">98</Text>
                                    </View>
                                </View>
                            </Card>
                        </TouchableOpacity>
                    </ScrollView>
                </View>

                {/* Coming Up Section */}
                <View>
                    <Text className="text-text-primary text-lg font-bold mb-4">Coming Up</Text>

                    {/* Mock Upcoming Match Card */}
                    <TouchableOpacity
                        className="mb-3"
                        activeOpacity={0.8}
                        onPress={() => router.push({ pathname: '/event/[id]', params: { id: 'mock-upcoming-1' } })}
                    >
                        <Card className="p-4 flex-row items-center">
                            <View className="items-center justify-center mr-4 w-12 border-r border-border-dark pr-4">
                                <Text className="text-text-secondary font-semibold text-xs">Today</Text>
                                <Text className="text-text-primary font-bold text-sm">20:00</Text>
                            </View>
                            <View className="flex-1">
                                <Text className="text-text-secondary text-xs uppercase font-medium mb-1">Champions League</Text>
                                <View className="flex-row items-center justify-between mb-1">
                                    <Text className="text-text-primary font-medium">Real Madrid</Text>
                                    <Text className="text-text-secondary">-</Text>
                                </View>
                                <View className="flex-row items-center justify-between">
                                    <Text className="text-text-primary font-medium">Man City</Text>
                                    <Text className="text-text-secondary">-</Text>
                                </View>
                            </View>
                        </Card>
                    </TouchableOpacity>

                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
