// components/ui/MatchCard.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Card } from './Card';
import { Badge } from './Badge';
import { Avatar } from './Avatar';
import { Colors } from '../../constants/colors';

export interface MatchCardProps {
    id: string;
    sportIcon: keyof typeof MaterialCommunityIcons.glyphMap;
    sportColor: string;
    homeTeam: { name: string; logo?: string; score: number };
    awayTeam: { name: string; logo?: string; score: number };
    status: 'live' | 'upcoming' | 'completed';
    timeLabel: string; // e.g., "75'", "Today 8 PM"
    isFull?: boolean;
    venue?: string;
    onPress?: () => void;
    onFollow?: () => void;
}

export function MatchCard({
    id,
    sportIcon,
    sportColor,
    homeTeam,
    awayTeam,
    status,
    timeLabel,
    isFull = false,
    venue,
    onPress,
    onFollow,
}: MatchCardProps) {

    return (
        <Card onPress={onPress} variant={isFull ? 'default' : 'elevated'} className="mb-3">
            {/* Header */}
            <View className="flex-row justify-between items-center p-3 border-b border-border">
                <View className="flex-row items-center">
                    <MaterialCommunityIcons name={sportIcon} size={16} color={sportColor} />
                    <Text className="text-textSecondary text-xs ml-2 font-medium">
                        {timeLabel}
                    </Text>
                </View>
                <Badge
                    label={status}
                    variant="status"
                    statusType={status}
                />
            </View>

            {/* Body: Teams & Score */}
            <View className="p-4 flex-row justify-between items-center">
                {/* Home Team */}
                <View className="flex-1 items-center">
                    <Avatar name={homeTeam.name} url={homeTeam.logo} size="md" />
                    <Text className="text-textPrimary font-semibold text-sm mt-2 text-center" numberOfLines={1}>
                        {homeTeam.name}
                    </Text>
                </View>

                {/* Score */}
                <View className="flex-1 items-center justify-center">
                    {status === 'upcoming' ? (
                        <Text className="text-textMuted text-lg font-bold tracking-widest">VS</Text>
                    ) : (
                        <View className="flex-row items-center gap-2">
                            <Text className="text-textPrimary text-3xl font-extrabold" style={{ fontVariant: ['tabular-nums'] }}>
                                {homeTeam.score}
                            </Text>
                            <Text className="text-textMuted text-lg">-</Text>
                            <Text className="text-textPrimary text-3xl font-extrabold" style={{ fontVariant: ['tabular-nums'] }}>
                                {awayTeam.score}
                            </Text>
                        </View>
                    )}
                </View>

                {/* Away Team */}
                <View className="flex-1 items-center">
                    <Avatar name={awayTeam.name} url={awayTeam.logo} size="md" />
                    <Text className="text-textPrimary font-semibold text-sm mt-2 text-center" numberOfLines={1}>
                        {awayTeam.name}
                    </Text>
                </View>
            </View>

            {/* Full View Footer */}
            {isFull && (
                <View className="p-3 bg-bg flex-row justify-between items-center rounded-b-lg border-t border-border">
                    <View className="flex-row items-center flex-1">
                        <MaterialCommunityIcons name="map-marker-outline" size={14} color={Colors.textMuted} />
                        <Text className="text-textSecondary text-xs ml-1 flex-1" numberOfLines={1}>
                            {venue || 'TBA'}
                        </Text>
                    </View>
                    {onFollow && (
                        <TouchableOpacity onPress={onFollow} className="ml-4">
                            <MaterialCommunityIcons name="heart-outline" size={20} color={Colors.textMuted} />
                        </TouchableOpacity>
                    )}
                </View>
            )}
        </Card>
    );
}
