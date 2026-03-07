// app/settings/index.tsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors } from '../../constants/colors';
import { useAuth } from '../../hooks/useAuth';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const LANGUAGES = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'Hindi' },
    { code: 'es', label: 'Español' },
    { code: 'fr', label: 'Français' },
    { code: 'ar', label: 'العربية' },
    { code: 'pt', label: 'Português' },
];

export default function SettingsScreen() {
    const router = useRouter();
    const { signOut, profile } = useAuth();
    const [language, setLanguage] = useState('en');
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    React.useEffect(() => {
        AsyncStorage.getItem('language').then(v => v && setLanguage(v));
        AsyncStorage.getItem('notifications_enabled').then(v => {
            if (v !== null) setNotificationsEnabled(v === 'true');
        });
    }, []);

    const handleSignOut = () => {
        Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Sign Out', style: 'destructive', onPress: signOut },
        ]);
    };

    const handleLanguage = () => {
        Alert.alert(
            'Select Language',
            '',
            [
                ...LANGUAGES.map(lang => ({
                    text: lang.label + (lang.code === language ? ' ✓' : ''),
                    onPress: async () => {
                        setLanguage(lang.code);
                        await AsyncStorage.setItem('language', lang.code);
                        Alert.alert('Language updated', `App language set to ${lang.label}. Restart to apply.`);
                    },
                })),
                { text: 'Cancel', style: 'cancel' },
            ]
        );
    };

    const handleNotificationsToggle = async (value: boolean) => {
        setNotificationsEnabled(value);
        await AsyncStorage.setItem('notifications_enabled', String(value));
    };

    const currentLanguageLabel = LANGUAGES.find(l => l.code === language)?.label ?? 'English';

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
                        onPress={() => router.push('/settings/pro' as any)}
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

                {/* Account */}
                <View className="px-4 mb-8">
                    <Text className="text-textSecondary font-bold text-xs uppercase tracking-wider mb-2 ml-2">Account</Text>
                    <View className="bg-bgSurface rounded-xl border border-border overflow-hidden">
                        <TouchableOpacity
                            onPress={() => router.push('/profile/edit' as any)}
                            className="flex-row items-center justify-between p-4 border-b border-border"
                        >
                            <Text className="text-textPrimary font-semibold text-base">Edit Profile</Text>
                            <MaterialCommunityIcons name="chevron-right" color={Colors.textMuted} size={20} />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => Alert.alert('Privacy', 'Privacy settings will be available in a future update.')}
                            className="flex-row items-center justify-between p-4 border-b border-border"
                        >
                            <Text className="text-textPrimary font-semibold text-base">Privacy Rules</Text>
                            <MaterialCommunityIcons name="chevron-right" color={Colors.textMuted} size={20} />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={handleSignOut}
                            className="flex-row items-center justify-between p-4"
                        >
                            <Text className="text-danger font-semibold text-base">Sign Out</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* App */}
                <View className="px-4 mb-8">
                    <Text className="text-textSecondary font-bold text-xs uppercase tracking-wider mb-2 ml-2">App</Text>
                    <View className="bg-bgSurface rounded-xl border border-border overflow-hidden">
                        <View className="flex-row items-center justify-between p-4 border-b border-border">
                            <Text className="text-textPrimary font-semibold text-base">Push Notifications</Text>
                            <Switch
                                value={notificationsEnabled}
                                onValueChange={handleNotificationsToggle}
                                trackColor={{ false: Colors.border, true: Colors.brand }}
                                thumbColor="#fff"
                            />
                        </View>
                        <TouchableOpacity
                            onPress={handleLanguage}
                            className="flex-row items-center justify-between p-4"
                        >
                            <Text className="text-textPrimary font-semibold text-base">Language</Text>
                            <View className="flex-row items-center">
                                <Text className="text-textSecondary mr-2 text-sm">{currentLanguageLabel}</Text>
                                <MaterialCommunityIcons name="chevron-right" color={Colors.textMuted} size={20} />
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* About */}
                <View className="px-4 mb-8">
                    <Text className="text-textSecondary font-bold text-xs uppercase tracking-wider mb-2 ml-2">About</Text>
                    <View className="bg-bgSurface rounded-xl border border-border overflow-hidden">
                        <View className="flex-row items-center justify-between p-4 border-b border-border">
                            <Text className="text-textPrimary font-semibold text-base">Version</Text>
                            <Text className="text-textMuted text-sm">1.0.0</Text>
                        </View>
                        <TouchableOpacity
                            onPress={() => Alert.alert('Terms', 'Terms of service will be available in a future update.')}
                            className="flex-row items-center justify-between p-4"
                        >
                            <Text className="text-textPrimary font-semibold text-base">Terms of Service</Text>
                            <MaterialCommunityIcons name="chevron-right" color={Colors.textMuted} size={20} />
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
