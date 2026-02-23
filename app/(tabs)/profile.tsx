import React from 'react';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../../hooks/useAuth';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';

export default function ProfileScreen() {
    const { profile, signOut } = useAuth();

    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            <ScrollView className="flex-1">
                {/* Header Profile Info */}
                <View className="items-center py-8 border-b border-border-dark bg-surface-dark">
                    <Avatar url={profile?.avatar_url} name={profile?.display_name} size={96} className="mb-4" />
                    <Text className="text-text-primary text-2xl font-bold mb-1">{profile?.display_name || 'User'}</Text>
                    <View className="flex-row items-center bg-surface-dark2 px-3 py-1 rounded-full mb-4">
                        <Text className="text-text-secondary text-sm capitalize">{profile?.role || 'Fan'}</Text>
                    </View>

                    <View className="flex-row w-full px-6 justify-around mt-4">
                        <View className="items-center">
                            <Text className="text-text-primary text-xl font-bold">12</Text>
                            <Text className="text-text-secondary text-xs uppercase">Matches Scored</Text>
                        </View>
                        <View className="w-px h-10 bg-border-dark" />
                        <View className="items-center">
                            <Text className="text-success text-xl font-bold">98%</Text>
                            <Text className="text-text-secondary text-xs uppercase">Accuracy</Text>
                        </View>
                        <View className="w-px h-10 bg-border-dark" />
                        <View className="items-center">
                            <Text className="text-text-primary text-xl font-bold">850</Text>
                            <Text className="text-text-secondary text-xs uppercase">Reputation</Text>
                        </View>
                    </View>
                </View>

                {/* Settings List */}
                <View className="p-4">
                    <Text className="text-text-secondary text-sm font-semibold uppercase mb-2 ml-2">Account</Text>
                    <View className="bg-surface-dark rounded-xl border border-border-dark overflow-hidden mb-6">
                        <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-border-dark">
                            <View className="flex-row items-center">
                                <MaterialCommunityIcons name="account-edit" size={24} color="#94A3B8" className="mr-3" />
                                <Text className="text-text-primary text-[16px]">Edit Profile</Text>
                            </View>
                            <MaterialCommunityIcons name="chevron-right" size={24} color="#64748B" />
                        </TouchableOpacity>
                        <TouchableOpacity className="flex-row items-center justify-between p-4">
                            <View className="flex-row items-center">
                                <MaterialCommunityIcons name="shield-check" size={24} color="#94A3B8" className="mr-3" />
                                <Text className="text-text-primary text-[16px]">Verification Status</Text>
                            </View>
                            <Text className="text-warning font-medium">Pending</Text>
                        </TouchableOpacity>
                    </View>

                    <Text className="text-text-secondary text-sm font-semibold uppercase mb-2 ml-2">Preferences</Text>
                    <View className="bg-surface-dark rounded-xl border border-border-dark overflow-hidden mb-8">
                        <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-border-dark">
                            <View className="flex-row items-center">
                                <MaterialCommunityIcons name="bell-outline" size={24} color="#94A3B8" className="mr-3" />
                                <Text className="text-text-primary text-[16px]">Push Notifications</Text>
                            </View>
                            <MaterialCommunityIcons name="chevron-right" size={24} color="#64748B" />
                        </TouchableOpacity>
                        <TouchableOpacity className="flex-row items-center justify-between p-4">
                            <View className="flex-row items-center">
                                <MaterialCommunityIcons name="theme-light-dark" size={24} color="#94A3B8" className="mr-3" />
                                <Text className="text-text-primary text-[16px]">Dark Mode</Text>
                            </View>
                            <Text className="text-text-secondary">On</Text>
                        </TouchableOpacity>
                    </View>

                    <Button variant="danger" onPress={signOut} leftIcon={<MaterialCommunityIcons name="logout" size={20} color="#fff" className="mr-2" />}>
                        Sign Out
                    </Button>
                    <Text className="text-center text-text-muted mt-6 mb-8 text-xs">Version 1.0.0 (ScoreWise Build)</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
