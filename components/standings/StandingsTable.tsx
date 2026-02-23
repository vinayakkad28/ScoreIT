import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { twMerge } from 'tailwind-merge';

export interface StandingRow {
    id: string;
    position: number;
    teamName: string;
    played: number;
    won: number;
    drawn: number;
    lost: number;
    goalsFor: number;
    goalsAgainst: number;
    goalDifference: number;
    points: number;
    form: ('W' | 'D' | 'L')[];
}

interface StandingsTableProps {
    data: StandingRow[];
    sportType?: 'football' | 'basketball' | 'custom';
}

export function StandingsTable({ data, sportType = 'football' }: StandingsTableProps) {
    return (
        <View className="w-full bg-surface-dark rounded-xl border border-border-dark overflow-hidden">
            {/* Header */}
            <View className="flex-row items-center px-4 py-3 bg-surface-dark2 border-b border-border-dark">
                <Text className="text-text-secondary text-xs font-bold w-8 text-center">#</Text>
                <Text className="text-text-secondary text-xs font-bold flex-1 ml-2">Team</Text>
                <View className="flex-row w-48 justify-between">
                    <Text className="text-text-secondary text-xs font-bold w-6 text-center">P</Text>
                    <Text className="text-text-secondary text-xs font-bold w-6 text-center">W</Text>
                    <Text className="text-text-secondary text-xs font-bold w-6 text-center">D</Text>
                    <Text className="text-text-secondary text-xs font-bold w-6 text-center">L</Text>
                    <Text className="text-text-secondary text-xs font-bold w-8 text-center">{sportType === 'football' ? 'GD' : 'PD'}</Text>
                    <Text className="text-text-primary text-xs font-bold w-8 text-right">PTS</Text>
                </View>
            </View>

            {/* Rows */}
            <ScrollView className="max-h-96" nestedScrollEnabled>
                {data.map((row, index) => (
                    <View
                        key={row.id}
                        className={twMerge(
                            "flex-row items-center px-4 py-3 border-b border-border-dark",
                            index === data.length - 1 && "border-b-0"
                        )}
                    >
                        <View className="w-8 items-center justify-center">
                            <Text className={twMerge(
                                "text-text-secondary text-sm font-bold",
                                row.position <= 4 && "text-success",
                                row.position >= data.length - 2 && "text-danger"
                            )}>{row.position}</Text>
                        </View>

                        <View className="flex-1 ml-2 flex-row items-center">
                            <MaterialCommunityIcons name="shield-half-full" size={16} color="#94A3B8" className="mr-2" />
                            <Text className="text-text-primary text-[14px] font-semibold" numberOfLines={1}>{row.teamName}</Text>
                        </View>

                        <View className="flex-row w-48 justify-between">
                            <Text className="text-text-secondary text-[13px] w-6 text-center">{row.played}</Text>
                            <Text className="text-text-secondary text-[13px] w-6 text-center">{row.won}</Text>
                            <Text className="text-text-secondary text-[13px] w-6 text-center">{row.drawn}</Text>
                            <Text className="text-text-secondary text-[13px] w-6 text-center">{row.lost}</Text>
                            <Text className="text-text-secondary text-[13px] w-8 text-center">{row.goalDifference > 0 ? `+${row.goalDifference}` : row.goalDifference}</Text>
                            <Text className="text-text-primary text-[14px] font-bold w-8 text-right">{row.points}</Text>
                        </View>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}
