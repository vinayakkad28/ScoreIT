// app/terms.tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/colors';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function TermsScreen() {
    const router = useRouter();

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary text-xl font-bold ml-2">Terms of Service</Text>
            </View>

            <ScrollView className="flex-1 p-6">
                <Text className="text-textPrimary font-bold text-lg mb-2">1. Account Rules</Text>
                <Text className="text-textSecondary mb-6">Users must provide accurate information. Disputing matches falsely may result in account termination.</Text>

                <Text className="text-textPrimary font-bold text-lg mb-2">2. Content Ownership</Text>
                <Text className="text-textSecondary mb-6">Match data generated via the Score Engine becomes part of the Global Amateur Record and cannot be deleted by free-tier users.</Text>

                <Text className="text-brandLight text-center mt-10">Last updated: Oct 2026</Text>
            </ScrollView>
        </SafeAreaView>
    );
}
