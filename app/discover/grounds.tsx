// app/discover/grounds.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { SearchBar } from '../../components/ui/SearchBar';
import { EmptyState } from '../../components/ui/EmptyState';
import { Button } from '../../components/ui/Button';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function GroundsScreen() {
    const router = useRouter();
    const [search, setSearch] = useState('');

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface justify-between">
                <View className="flex-row items-center">
                    <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                        <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                    </TouchableOpacity>
                    <Text className="text-textPrimary text-xl font-bold ml-2">Book a Ground</Text>
                </View>
                <Button label="Map View" variant="ghost" size="sm" leftIcon={<MaterialCommunityIcons name="map" size={16} color={Colors.textPrimary} />} onPress={() => { }} />
            </View>

            <View className="p-4 bg-bgSurface border-b border-border">
                <SearchBar value={search} onChangeText={setSearch} placeholder="Search turfs, grounds, stadiums..." />
            </View>

            <ScrollView className="flex-1 pt-4 px-4">
                {/* Placeholder cards */}
                <TouchableOpacity className="bg-bgSurface border border-border rounded-xl mb-4 overflow-hidden" onPress={() => router.push('/discover/ground/1')}>
                    <View className="h-40 bg-gray-800 items-center justify-center">
                        <MaterialCommunityIcons name="image" size={40} color={Colors.textMuted} />
                    </View>
                    <View className="p-4">
                        <View className="flex-row justify-between items-start mb-2">
                            <Text className="text-textPrimary font-bold text-lg flex-1">Downtown Turf 1</Text>
                            <View className="flex-row items-center ml-2 bg-warning/20 px-2 py-0.5 rounded border border-warning/30">
                                <MaterialCommunityIcons name="star" size={12} color={Colors.warning} />
                                <Text className="text-warning text-xs font-bold ml-1">4.8</Text>
                            </View>
                        </View>
                        <Text className="text-textSecondary text-sm mb-3">5 Football (5v5) • 2 Cricket Nets</Text>
                        <View className="flex-row items-center justify-between">
                            <Text className="text-brandLight font-bold">From $40/hr</Text>
                            <Text className="text-textMuted text-xs">2.4 km away</Text>
                        </View>
                    </View>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}
