// app/discover/opponents.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { SearchBar } from '../../components/ui/SearchBar';
import { EmptyState } from '../../components/ui/EmptyState';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function FindOpponentsScreen() {
    const router = useRouter();
    const [search, setSearch] = useState('');

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary text-xl font-bold ml-2">Find Opponents</Text>
            </View>
            <View className="p-4 bg-bgSurface border-b border-border">
                <SearchBar value={search} onChangeText={setSearch} placeholder="Search teams by name..." />
            </View>
            <ScrollView className="flex-1 pt-4">
                <EmptyState
                    iconName="shield-search"
                    title="No teams actively looking for matches"
                    subtitle="Set your team's status to 'Looking for Opponents' to attract challenges."
                    buttonLabel="Update Team Status"
                    onButtonPress={() => { }}
                />
            </ScrollView>
        </SafeAreaView>
    );
}
