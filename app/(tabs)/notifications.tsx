// app/(tabs)/notifications.tsx
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../hooks/useAuth';
import { EmptyState } from '../../components/ui/EmptyState';
import { Colors } from '../../constants/colors';

const ICON_MAP: Record<string, { icon: any; color: string }> = {
    assignment: { icon: 'clipboard-check', color: Colors.brand },
    match_update: { icon: 'whistle', color: Colors.success },
    dispute: { icon: 'alert-circle', color: Colors.error },
    achievement: { icon: 'trophy', color: Colors.gold },
    follow: { icon: 'account-plus', color: Colors.brandLight },
};

function timeAgo(dateStr: string): string {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 7) return `${days}d ago`;
    return new Date(dateStr).toLocaleDateString();
}

export default function NotificationsScreen() {
    const { session } = useAuth();
    const queryClient = useQueryClient();

    const { data: notifications, isLoading } = useQuery({
        queryKey: ['notifications', session?.user?.id],
        enabled: !!session?.user?.id,
        queryFn: async () => {
            const { data, error } = await supabase
                .from('notifications')
                .select('*')
                .eq('user_id', session!.user.id)
                .order('created_at', { ascending: false })
                .limit(30);
            if (error) throw error;
            return data ?? [];
        },
    });

    const markReadMutation = useMutation({
        mutationFn: async (id: string) => {
            await supabase.from('notifications').update({ is_read: true }).eq('id', id);
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
    });

    const markAllReadMutation = useMutation({
        mutationFn: async () => {
            if (!session?.user?.id) return;
            await supabase
                .from('notifications')
                .update({ is_read: true })
                .eq('user_id', session.user.id)
                .eq('is_read', false);
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
    });

    const unreadCount = notifications?.filter((n: any) => !n.is_read).length ?? 0;

    return (
        <SafeAreaView edges={['top']} className="flex-1 bg-bg">
            <View className="flex-row justify-between items-center px-4 py-3 border-b border-border bg-bgSurface">
                <View className="flex-row items-center">
                    <Text className="text-textPrimary text-xl font-bold">Notifications</Text>
                    {unreadCount > 0 && (
                        <View className="ml-2 bg-brand rounded-full px-2 py-0.5">
                            <Text className="text-white text-xs font-bold">{unreadCount}</Text>
                        </View>
                    )}
                </View>
                {unreadCount > 0 && (
                    <TouchableOpacity onPress={() => markAllReadMutation.mutate()}>
                        <Text className="text-brandLight text-sm font-semibold">Mark All Read</Text>
                    </TouchableOpacity>
                )}
            </View>

            {isLoading ? (
                <View className="flex-1 items-center justify-center">
                    <ActivityIndicator color={Colors.brand} />
                </View>
            ) : !notifications?.length ? (
                <EmptyState
                    iconName="bell-outline"
                    title="No notifications"
                    subtitle="You'll see match updates, assignments, and more here."
                />
            ) : (
                <ScrollView className="flex-1 pt-2">
                    {notifications.map((notif: any) => {
                        const iconInfo = ICON_MAP[notif.type] ?? { icon: 'bell', color: Colors.textMuted };
                        return (
                            <TouchableOpacity
                                key={notif.id}
                                onPress={() => !notif.is_read && markReadMutation.mutate(notif.id)}
                                className={`flex-row items-start mx-4 mb-3 p-4 rounded-xl border ${
                                    !notif.is_read
                                        ? 'bg-brand/5 border-brand/20'
                                        : 'bg-bgSurface border-border'
                                }`}
                                activeOpacity={notif.is_read ? 1 : 0.7}
                            >
                                <View
                                    className="w-10 h-10 rounded-full items-center justify-center mr-3 mt-0.5"
                                    style={{ backgroundColor: iconInfo.color + '20' }}
                                >
                                    <MaterialCommunityIcons name={iconInfo.icon} size={20} color={iconInfo.color} />
                                </View>
                                <View className="flex-1">
                                    <View className="flex-row justify-between items-start mb-1">
                                        <Text className="text-textPrimary font-bold text-sm flex-1 mr-2">
                                            {notif.title}
                                        </Text>
                                        <Text className="text-textMuted text-xs">{timeAgo(notif.created_at)}</Text>
                                    </View>
                                    <Text className="text-textSecondary text-sm leading-5">{notif.body}</Text>
                                </View>
                                {!notif.is_read && (
                                    <View className="w-2 h-2 rounded-full bg-brand mt-2 ml-2" />
                                )}
                            </TouchableOpacity>
                        );
                    })}
                    <View className="h-8" />
                </ScrollView>
            )}
        </SafeAreaView>
    );
}
