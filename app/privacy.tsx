// app/privacy.tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/colors';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function PrivacyScreen() {
    const router = useRouter();

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary text-xl font-bold ml-2">Privacy Policy</Text>
            </View>

            <ScrollView className="flex-1 p-6">
                <Text className="text-textPrimary font-bold text-lg mb-2">1. Data Collection</Text>
                <Text className="text-textSecondary mb-6">We collect your email, profile information, and match logs to provide a seamless Live Scoring and Global Leaderboard experience.</Text>

                <Text className="text-textPrimary font-bold text-lg mb-2">2. Geolocation</Text>
                <Text className="text-textSecondary mb-6">Location data is used strictly for Discovery features (Find Players, Find Grounds) and is not shared with third parties.</Text>

                <Text className="text-brandLight text-center mt-10">Last updated: Oct 2026</Text>
            </ScrollView>
        </SafeAreaView>
    );
}
