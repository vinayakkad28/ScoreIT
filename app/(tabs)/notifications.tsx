import React, { useState } from 'react';
import { View, Text, SafeAreaView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { FlashList } from '@shopify/flash-list';
import { Card } from '../../components/ui/Card';

interface NotificationItem {
    id: string;
    type: 'assignment' | 'match_update' | 'dispute';
    title: string;
    message: string;
    time: string;
    read: boolean;
}

const mockNotifications: NotificationItem[] = [
    {
        id: '1',
        type: 'assignment',
        title: 'New Assignment',
        message: "You've been assigned as primary scorekeeper for Real Madrid vs Barcelona.",
        time: '2 hours ago',
        read: false,
    },
    {
        id: '2',
        type: 'match_update',
        title: 'Match Started',
        message: 'Arsenal vs Man Utd has kicked off!',
        time: 'Yesterday',
        read: true,
    },
    {
        id: '3',
        type: 'dispute',
        title: 'Dispute Raised',
        message: 'A score dispute was raised in Lakers vs Celtics.',
        time: '2 days ago',
        read: true,
    },
    {
        id: '4',
        type: 'assignment',
        title: 'Assignment Reminder',
        message: 'Your assignment for upcoming match is due soon.',
        time: '3 days ago',
        read: true,
    },
    {
        id: '5',
        type: 'match_update',
        title: 'Match Ended',
        message: 'Liverpool vs Chelsea has concluded. Check results!',
        time: '4 days ago',
        read: true,
    },
];

export default function NotificationsScreen() {
    const [notifications, setNotifications] = useState<NotificationItem[]>(mockNotifications);

    const markAsRead = (id: string) => {
        setNotifications(prev =>
            prev.map(n => (n.id === id ? { ...n, read: true } : n))
        );
    };

    const markAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const renderItem = ({ item }: { item: NotificationItem }) => (
        <Card
            key={item.id}
            className={`mx-4 mb-3 p-4 border-l-4 ${!item.read ? 'border-l-primary-light bg-surface-dark2' : 'border-l-transparent bg-surface-dark'}`}
            onPress={() => markAsRead(item.id)}
        >
            <View className="flex-row">
                <View className="mr-3 mt-1">
                    {item.type === 'assignment' && <MaterialCommunityIcons name="clipboard-check" size={24} color="#3B82F6" />}
                    {item.type === 'match_update' && <MaterialCommunityIcons name="whistle" size={24} color="#10B981" />}
                    {item.type === 'dispute' && <MaterialCommunityIcons name="alert-circle" size={24} color="#EF4444" />}
                </View>
                <View className="flex-1">
                    <View className="flex-row justify-between items-start mb-1">
                        <Text className="text-text-primary font-bold">{item.title}</Text>
                        <Text className="text-text-muted text-xs">{item.time}</Text>
                    </View>
                    <Text className="text-text-secondary text-sm leading-5">{item.message}</Text>
                </View>
            </View>
        </Card>
    );

    return (
        <SafeAreaView className="flex-1 bg-background-dark">
            <View className="flex-row justify-between items-center px-4 py-3 border-b border-border-dark">
                <Text className="text-text-primary text-xl font-bold">Notifications</Text>
                <TouchableOpacity onPress={markAllAsRead}>
                    <Text className="text-primary-light font-medium">Mark All Read</Text>
                </TouchableOpacity>
            </View>

            <View className="flex-1">
                <FlashList
                    data={notifications}
                    renderItem={renderItem}
                    // @ts-ignore
                    estimatedItemSize={100}
                    contentContainerStyle={{ paddingTop: 16, paddingBottom: 24 }}
                />
            </View>
        </SafeAreaView>
    );
}
