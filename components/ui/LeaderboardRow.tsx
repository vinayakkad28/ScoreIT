// components/ui/LeaderboardRow.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Avatar } from './Avatar';
import { Colors } from '../../constants/colors';

export interface LeaderboardRowProps {
    rank: number;
    name: string;
    avatarUrl?: string;
    city?: string;
    primaryStat: string | number;
    statLabel?: string;
    trend?: 'up' | 'down' | 'new' | 'same';
    isCurrentUser?: boolean;
    onPress?: () => void;
}

export function LeaderboardRow({
    rank,
    name,
    avatarUrl,
    city,
    primaryStat,
    statLabel,
    trend,
    isCurrentUser = false,
    onPress
}: LeaderboardRowProps) {

    const getRankMedal = () => {
        if (rank === 1) return <MaterialCommunityIcons name="medal" size={24} color={Colors.gold} />;
        if (rank === 2) return <MaterialCommunityIcons name="medal" size={24} color={Colors.silver} />;
        if (rank === 3) return <MaterialCommunityIcons name="medal" size={24} color={Colors.bronze} />;
        return <Text className="text-textSecondary font-bold text-base w-6 text-center">{rank}</Text>;
    };

    const getTrendIcon = () => {
        switch (trend) {
            case 'up': return <MaterialCommunityIcons name="chevron-up" size={20} color={Colors.success} />;
            case 'down': return <MaterialCommunityIcons name="chevron-down" size={20} color={Colors.danger} />;
            case 'new': return <Text className="text-[10px] text-info font-bold uppercase">New</Text>;
            default: return <MaterialCommunityIcons name="minus" size={16} color={Colors.textMuted} />;
        }
    };

    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            className={`flex-row items-center py-3 px-4 border-b border-border ${isCurrentUser ? 'bg-brandDim/20' : 'bg-transparent'}`}
        >
            {/* Rank */}
            <View className="w-8 items-center justify-center mr-2">
                {getRankMedal()}
            </View>

            {/* Avatar & Info */}
            <View className="flex-row flex-1 items-center">
                <Avatar name={name} url={avatarUrl} size="sm" />
                <View className="ml-3 flex-1 justify-center">
                    <Text className="text-textPrimary font-semibold text-sm" numberOfLines={1}>
                        {name}
                        {isCurrentUser && " (You)"}
                    </Text>
                    {city && (
                        <Text className="text-textSecondary text-xs mt-0.5" numberOfLines={1}>{city}</Text>
                    )}
                </View>
            </View>

            {/* Stat */}
            <View className="items-end justify-center mr-3">
                <Text className="text-textPrimary font-bold text-lg" style={{ fontVariant: ['tabular-nums'] }}>
                    {primaryStat}
                </Text>
                {statLabel && (
                    <Text className="text-textMuted text-[10px] uppercase tracking-wider">{statLabel}</Text>
                )}
            </View>

            {/* Trend */}
            <View className="w-8 items-center justify-center">
                {trend && getTrendIcon()}
            </View>
        </TouchableOpacity>
    );
}
