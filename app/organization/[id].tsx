import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export default function OrganizationDashboard() {
    const { id } = useLocalSearchParams();
    const [activeTab, setActiveTab] = useState<'overview' | 'teams' | 'events' | 'standings'>('overview');

    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            <ScrollView className="flex-1">
                {/* Banner and Logo */}
                <View className="relative h-40 bg-surface-dark border-b border-border-dark">
                    <View className="absolute inset-0 bg-primary-dark opacity-80" />
                    <TouchableOpacity onPress={() => router.back()} className="absolute top-4 left-4 p-2 bg-black/50 rounded-full z-10">
                        <MaterialCommunityIcons name="arrow-left" size={24} color="#ffffff" />
                    </TouchableOpacity>

                    <View className="absolute -bottom-12 left-6 border-4 border-background-dark rounded-xl bg-surface-dark2 h-24 w-24 items-center justify-center">
                        <MaterialCommunityIcons name="shield-star" size={48} color="#3B82F6" />
                    </View>
                    <View className="absolute bottom-4 right-4 bg-black/60 px-3 py-1 rounded-full flex-row items-center">
                        <MaterialCommunityIcons name="account-group" size={14} color="#ffffff" className="mr-1" />
                        <Text className="text-white text-xs font-bold">12.5k Followers</Text>
                    </View>
                </View>

                <View className="px-6 pt-14 pb-6">
                    <Text className="text-text-primary text-2xl font-bold mb-1">Premier League</Text>
                    <Text className="text-text-secondary flex-row items-center text-sm mb-4">
                        <MaterialCommunityIcons name="map-marker" size={14} color="#94A3B8" /> England • Football
                    </Text>

                    <View className="flex-row gap-3">
                        <Button variant="primary" className="flex-1" leftIcon={<MaterialCommunityIcons name="plus" size={20} color="#fff" />}>
                            Follow
                        </Button>
                        <Button variant="outline" className="px-4">
                            <MaterialCommunityIcons name="share-variant" size={20} color="#fff" />
                        </Button>
                    </View>
                </View>

                {/* Tabs */}
                <View className="flex-row border-b border-border-dark px-4 gap-4">
                    <TouchableOpacity
                        className={`pb-3 ${activeTab === 'overview' ? 'border-b-2 border-primary-light' : ''}`}
                        onPress={() => setActiveTab('overview')}
                    >
                        <Text className={`font-semibold ${activeTab === 'overview' ? 'text-primary-light' : 'text-text-secondary'}`}>Overview</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        className={`pb-3 ${activeTab === 'events' ? 'border-b-2 border-primary-light' : ''}`}
                        onPress={() => setActiveTab('events')}
                    >
                        <Text className={`font-semibold ${activeTab === 'events' ? 'text-primary-light' : 'text-text-secondary'}`}>Events</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        className={`pb-3 ${activeTab === 'standings' ? 'border-b-2 border-primary-light' : ''}`}
                        onPress={() => setActiveTab('standings')}
                    >
                        <Text className={`font-semibold ${activeTab === 'standings' ? 'text-primary-light' : 'text-text-secondary'}`}>Standings</Text>
                    </TouchableOpacity>
                </View>

                {/* Content */}
                <View className="p-4">
                    {activeTab === 'overview' && (
                        <View>
                            <Text className="text-text-primary font-bold text-lg mb-4">Recent Results</Text>
                            <Card className="p-4 mb-4">
                                <Text className="text-text-secondary text-xs uppercase text-center mb-2">Matchday 4</Text>
                                <View className="flex-row justify-between items-center px-4">
                                    <Text className="text-text-primary font-bold">Arsenal</Text>
                                    <View className="bg-surface-dark2 px-3 py-1 rounded-md border border-border-dark">
                                        <Text className="text-text-primary font-bold text-lg tracking-widest">2 - 1</Text>
                                    </View>
                                    <Text className="text-text-primary font-bold">Chelsea</Text>
                                </View>
                            </Card>

                            <Text className="text-text-primary font-bold text-lg mb-4 mt-4">Top Teams</Text>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row mb-8">
                                {[1, 2, 3, 4].map(i => (
                                    <View key={i} className="items-center mr-6 border border-border-dark bg-surface-dark p-4 rounded-xl w-28">
                                        <View className="w-12 h-12 rounded-full bg-surface-dark2 mb-2 items-center justify-center">
                                            <MaterialCommunityIcons name="shield" size={24} color="#3B82F6" />
                                        </View>
                                        <Text className="text-text-primary font-bold text-center" numberOfLines={1}>Team {i}</Text>
                                    </View>
                                ))}
                            </ScrollView>
                        </View>
                    )}

                    {activeTab === 'events' && (
                        <View className="items-center justify-center py-12">
                            <MaterialCommunityIcons name="calendar-blank" size={48} color="#2E3F57" className="mb-4" />
                            <Text className="text-text-secondary text-center">No upcoming events scheduled.</Text>
                        </View>
                    )}

                    {activeTab === 'standings' && (
                        <View className="py-2">
                            <Text className="text-text-secondary mb-4">View the detailed standings in the dedicated section.</Text>
                            <Button variant="outline" onPress={() => router.push({ pathname: '/organization/fixtures', params: { id } })}>
                                View Full Standings
                            </Button>
                        </View>
                    )}
                </View>
            </ScrollView>

            {/* Floating Action Button for Admins */}
            <TouchableOpacity
                className="absolute bottom-6 right-6 w-14 h-14 bg-primary rounded-full items-center justify-center shadow-lg shadow-primary/50"
                onPress={() => router.push('/event/create')}
            >
                <MaterialCommunityIcons name="plus" size={30} color="#ffffff" />
            </TouchableOpacity>
        </SafeAreaView>
    );
}
