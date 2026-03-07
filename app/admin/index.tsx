// app/admin/index.tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { Colors } from '../../constants/colors';
import { EmptyState } from '../../components/ui/EmptyState';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function AdminPanelScreen() {
    const router = useRouter();
    const { profile } = useAuth();

    const { data: stats, isLoading } = useQuery({
        queryKey: ['admin-stats'],
        enabled: profile?.role === 'admin',
        queryFn: async () => {
            const [users, disputes, events, teams] = await Promise.all([
                supabase.from('profiles').select('id', { count: 'exact', head: true }),
                supabase.from('disputes').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
                supabase.from('events').select('id', { count: 'exact', head: true }).eq('status', 'live'),
                supabase.from('teams').select('id', { count: 'exact', head: true }),
            ]);
            return {
                users: users.count ?? 0,
                openDisputes: disputes.count ?? 0,
                liveMatches: events.count ?? 0,
                teams: teams.count ?? 0,
            };
        },
    });

    if (profile?.role !== 'admin') {
        return (
            <SafeAreaView edges={['top']} className="flex-1 bg-bg">
                <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                    <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                        <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                    </TouchableOpacity>
                    <Text className="text-warning text-xl font-bold ml-2">App Admin</Text>
                </View>
                <EmptyState
                    iconName="shield-lock"
                    title="Access denied"
                    subtitle="Admin privileges required to access this panel."
                />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row items-center p-4 border-b border-border bg-bgSurface">
                <TouchableOpacity onPress={() => router.back()} className="p-2 -ml-2">
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.textPrimary} />
                </TouchableOpacity>
                <Text className="text-warning text-xl font-bold ml-2">App Admin</Text>
            </View>

            <ScrollView className="flex-1 pt-4">
                {isLoading ? (
                    <View className="items-center py-10">
                        <ActivityIndicator color={Colors.brand} />
                    </View>
                ) : (
                    <>
                        <View className="flex-row flex-wrap px-4 gap-4 mb-6">
                            <View className="flex-1 min-w-[140px] bg-bgElevated p-4 rounded-xl border border-border">
                                <Text className="text-textSecondary text-xs font-bold uppercase tracking-wider">Total Users</Text>
                                <Text className="text-textPrimary text-2xl font-bold mt-1">{stats?.users.toLocaleString() ?? '—'}</Text>
                            </View>
                            <View className="flex-1 min-w-[140px] bg-bgElevated p-4 rounded-xl border border-border">
                                <Text className="text-textSecondary text-xs font-bold uppercase tracking-wider">Open Disputes</Text>
                                <Text className="text-danger text-2xl font-bold mt-1">{stats?.openDisputes ?? '—'}</Text>
                            </View>
                            <View className="flex-1 min-w-[140px] bg-bgElevated p-4 rounded-xl border border-border">
                                <Text className="text-textSecondary text-xs font-bold uppercase tracking-wider">Live Matches</Text>
                                <Text className="text-success text-2xl font-bold mt-1">{stats?.liveMatches ?? '—'}</Text>
                            </View>
                            <View className="flex-1 min-w-[140px] bg-bgElevated p-4 rounded-xl border border-border">
                                <Text className="text-textSecondary text-xs font-bold uppercase tracking-wider">Total Teams</Text>
                                <Text className="text-textPrimary text-2xl font-bold mt-1">{stats?.teams ?? '—'}</Text>
                            </View>
                        </View>
                        <EmptyState
                            iconName="shield-account"
                            title="Admin privileges verified"
                            subtitle="Use the desktop web client for comprehensive moderation tools."
                        />
                    </>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}
