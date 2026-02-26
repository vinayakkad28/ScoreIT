// app/discover/players.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { SearchBar } from '../../components/ui/SearchBar';
import { EmptyState } from '../../components/ui/EmptyState';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function FindPlayersScreen() {
    const router = useRouter();
    const [search, setSearch] = useState('');

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary text-xl font-bold ml-2">Find Athletes</Text>
            </View>
            <View className="p-4 bg-bgSurface border-b border-border">
                <SearchBar value={search} onChangeText={setSearch} placeholder="Search by name, sport, or city..." />
                <View className="flex-row items-center mt-3">
                    <MaterialCommunityIcons name="map-marker-radius" size={16} color={Colors.brandLight} />
                    <Text className="text-brandLight text-xs ml-1 font-semibold">Showing players within 50km</Text>
                </View>
            </View>
            <ScrollView className="flex-1 pt-4">
                <EmptyState
                    iconName="account-search-outline"
                    title="No players found nearby"
                    subtitle="Try increasing your search radius or changing the sport filter."
                />
            </ScrollView>
        </SafeAreaView>
    );
}
