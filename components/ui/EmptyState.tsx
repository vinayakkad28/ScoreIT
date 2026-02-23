import React from 'react';
import { View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { twMerge } from 'tailwind-merge';

interface EmptyStateProps {
    icon?: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
    title: string;
    description?: string;
    action?: React.ReactNode;
    className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
    return (
        <View className={twMerge('flex-1 items-center justify-center py-12 px-6', className)}>
            {icon && (
                <View className="w-16 h-16 rounded-full bg-surface-dark items-center justify-center mb-4">
                    <MaterialCommunityIcons name={icon} size={32} color="#94A3B8" />
                </View>
            )}
            <Text className="text-text-primary text-[18px] font-semibold text-center mb-2">{title}</Text>
            {description && (
                <Text className="text-text-secondary text-[15px] text-center mb-6">{description}</Text>
            )}
            {action && <View>{action}</View>}
        </View>
    );
}
