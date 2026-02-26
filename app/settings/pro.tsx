// app/settings/pro.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { Button } from '../../components/ui/Button';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function ProUpgradeScreen() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    return (
        <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="close" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1 px-6 pt-10">
                <View className="items-center mb-8">
                    <MaterialCommunityIcons name="star-circle" color={Colors.gold} size={80} />
                    <Text className="text-textPrimary text-3xl font-extrabold mt-6 text-center">ScoreWise Pro</Text>
                    <Text className="text-textSecondary text-base text-center mt-3">Take your sports organization to the next level.</Text>
                </View>

                <View className="bg-bgSurface border border-gold/30 rounded-2xl p-6 mb-8">
                    <View className="flex-row items-center mb-4">
                        <MaterialCommunityIcons name="check-circle" color={Colors.gold} size={20} />
                        <Text className="text-textPrimary font-semibold ml-3 flex-1">Unlimited Tournaments</Text>
                    </View>
                    <View className="flex-row items-center mb-4">
                        <MaterialCommunityIcons name="check-circle" color={Colors.gold} size={20} />
                        <Text className="text-textPrimary font-semibold ml-3 flex-1">Advanced Player Analytics</Text>
                    </View>
                    <View className="flex-row items-center mb-4">
                        <MaterialCommunityIcons name="check-circle" color={Colors.gold} size={20} />
                        <Text className="text-textPrimary font-semibold ml-3 flex-1">Export Data to CSV / PDF</Text>
                    </View>
                    <View className="flex-row items-center">
                        <MaterialCommunityIcons name="check-circle" color={Colors.gold} size={20} />
                        <Text className="text-textPrimary font-semibold ml-3 flex-1">Verified Organizations Badge</Text>
                    </View>
                </View>

                <View className="mt-4 pb-12">
                    <Text className="text-center text-textMuted text-xs mb-4">Billed $9.99/mo or $99.99/yr</Text>
                    <Button label="Subscribe Now" onPress={() => setLoading(true)} isLoading={loading} size="xl" />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
