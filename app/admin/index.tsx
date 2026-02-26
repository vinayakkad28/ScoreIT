// app/admin/index.tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { EmptyState } from '../../components/ui/EmptyState';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function AdminPanelScreen() {
    const router = useRouter();

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-warning text-xl font-bold ml-2">App Admin</Text>
            </View>

            <ScrollView className="flex-1 pt-4">
                <View className="flex-row px-4 gap-4 mb-6">
                    <View className="flex-1 bg-bgElevated p-4 rounded-xl border border-border">
                        <Text className="text-textSecondary text-xs font-bold uppercase tracking-wider">Active Users</Text>
                        <Text className="text-textPrimary text-2xl font-bold mt-1">4,281</Text>
                    </View>
                    <View className="flex-row items-center bg-bgElevated p-4 rounded-xl border border-border flex-1">
                        <View className="w-full">
                            <Text className="text-textSecondary text-xs font-bold uppercase tracking-wider">Open Disputes</Text>
                            <Text className="text-danger text-2xl font-bold mt-1">12</Text>
                        </View>
                    </View>
                </View>
                <EmptyState
                    iconName="shield-account"
                    title="Admin privileges verified"
                    subtitle="Use the desktop web client for comprehensive moderation tools."
                />
            </ScrollView>
        </SafeAreaView>
    );
}
