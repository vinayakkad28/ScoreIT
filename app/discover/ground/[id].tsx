// app/discover/ground/[id].tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../../constants/colors';
import { Button } from '../../../components/ui/Button';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function GroundDetailScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams();
    const [loading, setLoading] = useState(false);

    return (
        <SafeAreaView edges={['top', 'bottom']} className="flex-1 bg-bg">
            <ScrollView className="flex-1" bounces={false}>
                {/* Image Header */}
                <View className="h-64 bg-gray-800 relative justify-center items-center">
                    <MaterialCommunityIcons name="image" size={48} color={Colors.textMuted} />
                    <TouchableOpacity onPress={() => router.back()} className="absolute top-4 left-4 p-2 bg-black/50 rounded-full">
                        <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
                    </TouchableOpacity>
                </View>

                <View className="p-6">
                    <View className="flex-row justify-between items-start mb-2">
                        <Text className="text-textPrimary text-3xl font-extrabold flex-1">Downtown Turf 1</Text>
                    </View>
                    <Text className="text-textSecondary text-base mb-6">Central Park Avenue, New York</Text>

                    <View className="flex-row gap-4 mb-8">
                        <View className="items-center bg-bgElevated p-3 rounded-xl flex-1 border border-border">
                            <MaterialCommunityIcons name="water-outline" size={24} color={Colors.brandLight} />
                            <Text className="text-textPrimary text-xs font-bold mt-2">Water</Text>
                        </View>
                        <View className="items-center bg-bgElevated p-3 rounded-xl flex-1 border border-border">
                            <MaterialCommunityIcons name="lightbulb-on-outline" size={24} color={Colors.warning} />
                            <Text className="text-textPrimary text-xs font-bold mt-2">Floodlights</Text>
                        </View>
                        <View className="items-center bg-bgElevated p-3 rounded-xl flex-1 border border-border">
                            <MaterialCommunityIcons name="parking" size={24} color={Colors.textSecondary} />
                            <Text className="text-textPrimary text-xs font-bold mt-2">Parking</Text>
                        </View>
                    </View>

                    <Text className="text-textPrimary font-bold text-lg mb-4">Availability</Text>
                    <View className="bg-bgSurface border border-border rounded-xl p-4 items-center">
                        <MaterialCommunityIcons name="calendar-lock" size={32} color={Colors.textMuted} className="mb-2" />
                        <Text className="text-textPrimary text-center font-bold">Live Booking Engine Offline</Text>
                        <Text className="text-textSecondary text-center text-sm mt-1">Select a date to view available slots.</Text>
                    </View>
                </View>
            </ScrollView>

            <View className="p-4 border-t border-border bg-bgSurface">
                <Button
                    label="Book Slot ($40/hr)"
                    onPress={() => Alert.alert('Coming Soon', 'Online slot booking will be available in a future update. Please contact the ground owner directly.')}
                    size="xl"
                    fullWidth
                />
            </View>
        </SafeAreaView>
    );
}
