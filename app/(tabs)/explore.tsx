import React, { useState } from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { twMerge } from 'tailwind-merge';

const CATEGORIES = ['All', 'Football', 'Basketball', 'Tennis', 'Cricket'];

export default function ExploreScreen() {
    const [activeTab, setActiveTab] = useState('All');

    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            <View className="px-4 py-4 border-b border-border-dark">
                <Text className="text-text-primary text-2xl font-bold mb-4">Explore</Text>

                {/* Search Bar */}
                <View className="flex-row items-center bg-surface-dark border border-border-dark rounded-xl px-3 h-12 mb-4">
                    <MaterialCommunityIcons name="magnify" size={24} color="#94A3B8" />
                    <TextInput
                        className="flex-1 h-full ml-2 text-text-primary text-[15px]"
                        placeholder="Search teams, leagues, sports..."
                        placeholderTextColor="#64748B"
                    />
                </View>

                {/* Categories */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
                    {CATEGORIES.map(cat => (
                        <TouchableOpacity
                            key={cat}
                            onPress={() => setActiveTab(cat)}
                            className={twMerge(
                                "px-4 py-2 rounded-full mr-2 border",
                                activeTab === cat
                                    ? 'bg-primary-light border-primary-light'
                                    : 'bg-surface-dark border-border-dark'
                            )}
                        >
                            <Text className={twMerge(
                                "font-medium",
                                activeTab === cat ? 'text-text-primary' : 'text-text-secondary'
                            )}>
                                {cat}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <ScrollView className="flex-1 px-4 py-6">
                <View className="flex-1 justify-center items-center py-20">
                    <MaterialCommunityIcons name="telescope" size={64} color="#2E3F57" className="mb-4" />
                    <Text className="text-text-primary text-lg font-bold">Discover Events</Text>
                    <Text className="text-text-secondary text-center mt-2 px-8">
                        Search for your favorite teams, explore trending leagues, or find local matches.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
