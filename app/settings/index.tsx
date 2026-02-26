// app/settings/index.tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { useAuth } from '../../hooks/useAuth';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function SettingsScreen() {
    const router = useRouter();
    const { signOut, profile } = useAuth();

    const handleSignOut = () => {
        Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Sign Out', style: 'destructive', onPress: signOut }
        ]);
    };

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-textPrimary text-xl font-bold ml-2">Settings</Text>
            </View>
            <ScrollView className="flex-1 pt-4">

                {/* Pro Banner */}
                {!profile?.is_pro && (
                    <TouchableOpacity
                        onPress={() => router.push('/settings/pro')}
                        className="mx-4 mb-6 p-4 rounded-xl items-center flex-row justify-between bg-gold/10 border border-gold/30"
                    >
                        <View className="flex-row items-center">
                            <MaterialCommunityIcons name="star-circle" color={Colors.gold} size={28} />
                            <View className="ml-3">
                                <Text className="text-gold font-bold text-base">Upgrade to Pro</Text>
                                <Text className="text-gold/70 text-xs mt-0.5">Unlock advanced analytics</Text>
                            </View>
                        </View>
                        <MaterialCommunityIcons name="chevron-right" color={Colors.gold} size={24} />
                    </TouchableOpacity>
                )}

                <View className="px-4 mb-8">
                    <Text className="text-textSecondary font-bold text-xs uppercase tracking-wider mb-2 ml-2">Account</Text>
                    <View className="bg-bgSurface rounded-xl border border-border overflow-hidden">
                        <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-border">
                            <Text className="text-textPrimary font-semibold text-base">Edit Profile</Text>
                            <MaterialCommunityIcons name="chevron-right" color={Colors.textMuted} size={20} />
                        </TouchableOpacity>
                        <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-border">
                            <Text className="text-textPrimary font-semibold text-base">Privacy Rules</Text>
                            <MaterialCommunityIcons name="chevron-right" color={Colors.textMuted} size={20} />
                        </TouchableOpacity>
                        <TouchableOpacity className="flex-row items-center justify-between p-4" onPress={handleSignOut}>
                            <Text className="text-danger font-semibold text-base">Sign Out</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View className="px-4 mb-8">
                    <Text className="text-textSecondary font-bold text-xs uppercase tracking-wider mb-2 ml-2">App</Text>
                    <View className="bg-bgSurface rounded-xl border border-border overflow-hidden">
                        <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-border">
                            <Text className="text-textPrimary font-semibold text-base">Notifications</Text>
                            <MaterialCommunityIcons name="chevron-right" color={Colors.textMuted} size={20} />
                        </TouchableOpacity>
                        <TouchableOpacity className="flex-row items-center justify-between p-4">
                            <Text className="text-textPrimary font-semibold text-base">Language</Text>
                            <View className="flex-row items-center">
                                <Text className="text-textSecondary mr-2 text-sm">English</Text>
                                <MaterialCommunityIcons name="chevron-right" color={Colors.textMuted} size={20} />
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
