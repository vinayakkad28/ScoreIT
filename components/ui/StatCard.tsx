// components/ui/StatCard.tsx
import React from 'react';
import { View, Text } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Card } from './Card';
import { Colors } from '../../constants/colors';

export interface StatCardProps {
    label: string;
    value: string | number;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    icon?: keyof typeof MaterialCommunityIcons.glyphMap;
    iconColor?: string;
}

export function StatCard({ label, value, trend, trendValue, icon, iconColor = Colors.brand }: StatCardProps) {
    return (
        <Card variant="default" className="p-4 flex-1 m-1">
            <View className="flex-row justify-between items-start mb-2">
                <Text className="text-textSecondary text-xs font-semibold uppercase tracking-wider">
                    {label}
                </Text>
                {icon && (
                    <MaterialCommunityIcons name={icon} size={18} color={iconColor} />
                )}
            </View>

            <Text className="text-textPrimary text-3xl font-bold" style={{ fontVariant: ['tabular-nums'] }}>
                {value}
            </Text>

            {trend && trendValue && (
                <View className="flex-row items-center mt-2">
                    {trend === 'up' && <MaterialCommunityIcons name="trending-up" size={14} color={Colors.success} />}
                    {trend === 'down' && <MaterialCommunityIcons name="trending-down" size={14} color={Colors.danger} />}
                    {trend === 'neutral' && <MaterialCommunityIcons name="minus" size={14} color={Colors.textMuted} />}
                    <Text
                        className={`text-xs ml-1 ${trend === 'up' ? 'text-success' : trend === 'down' ? 'text-danger' : 'text-textMuted'
                            }`}
                    >
                        {trendValue}
                    </Text>
                </View>
            )}
        </Card>
    );
}
