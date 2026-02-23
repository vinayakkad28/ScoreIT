import React from 'react';
import { View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { twMerge } from 'tailwind-merge';

interface OfflineBannerProps {
    isOffline: boolean;
    message?: string;
    className?: string;
}

export function OfflineBanner({ isOffline, message = 'You are currently offline.', className }: OfflineBannerProps) {
    if (!isOffline) return null;

    return (
        <View className={twMerge('bg-warning px-4 py-2 flex-row items-center justify-center', className)}>
            <MaterialCommunityIcons name="wifi-off" size={16} color="#0F1923" />
            <Text className="text-text-lightPrimary text-[12px] font-semibold ml-2">{message}</Text>
        </View>
    );
}
