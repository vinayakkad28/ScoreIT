// components/ui/ResultShareCard.tsx
import React, { forwardRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ViewShot from 'react-native-view-shot';
import { Colors } from '../../constants/colors';
import { Avatar } from './Avatar';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export interface ResultShareCardProps {
    sportColor: string;
    homeTeam: { name: string; logo?: string; score: number };
    awayTeam: { name: string; logo?: string; score: number };
    matchDate: string;
    venue: string;
    playerOfMatch?: { name: string; avatar?: string; scoreObj: string };
    tournamentName?: string;
}

export const ResultShareCard = forwardRef<ViewShot, ResultShareCardProps>(({
    sportColor,
    homeTeam,
    awayTeam,
    matchDate,
    venue,
    playerOfMatch,
    tournamentName
}, ref) => {
    return (
        <ViewShot ref={ref} options={{ format: 'jpg', quality: 0.9 }}>
            {/* 1200x630 aspect ratio for social share (approx 600x315 logical pts) */}
            <View style={{ width: 600, height: 315, backgroundColor: Colors.bg }} className="overflow-hidden">

                {/* Background gradient hint */}
                <View
                    className="absolute inset-0 opacity-20"
                    style={{ backgroundColor: sportColor }}
                />
                <View className="absolute inset-0 bg-black/40" />

                <View className="flex-1 justify-between p-8 border-4 border-border/30 m-2 rounded-2xl relative">

                    {/* Header */}
                    <View className="flex-row justify-between items-start">
                        <View>
                            <Text className="text-white font-bold text-xl tracking-tight">
                                {tournamentName || "Friendly Match"}
                            </Text>
                            <Text className="text-gray-300 text-sm mt-1">{matchDate} • {venue}</Text>
                        </View>
                        <View className="bg-bgElevated px-3 py-1.5 rounded-full border border-border">
                            <Text className="text-white font-bold tracking-widest text-xs">SCOREWISE</Text>
                        </View>
                    </View>

                    {/* Center Scores */}
                    <View className="flex-row items-center justify-between px-4 my-8">
                        <View className="items-center flex-1">
                            <Avatar name={homeTeam.name} url={homeTeam.logo} size="lg" />
                            <Text className="text-white font-bold text-xl mt-3 text-center" numberOfLines={2}>
                                {homeTeam.name}
                            </Text>
                        </View>

                        <View className="items-center mx-6">
                            <View className="flex-row items-center gap-4">
                                <Text className="text-white font-black text-6xl" style={{ fontVariant: ['tabular-nums'] }}>{homeTeam.score}</Text>
                                <Text className="text-gray-400 font-light text-4xl">-</Text>
                                <Text className="text-white font-black text-6xl" style={{ fontVariant: ['tabular-nums'] }}>{awayTeam.score}</Text>
                            </View>
                            <Text className="text-gray-400 font-semibold tracking-widest text-xs mt-2 uppercase">Final Score</Text>
                        </View>

                        <View className="items-center flex-1">
                            <Avatar name={awayTeam.name} url={awayTeam.logo} size="lg" />
                            <Text className="text-white font-bold text-xl mt-3 text-center" numberOfLines={2}>
                                {awayTeam.name}
                            </Text>
                        </View>
                    </View>

                    {/* Footer - Player of the Match */}
                    <View className="flex-row justify-between items-end">
                        {playerOfMatch ? (
                            <View className="flex-row items-center bg-bgElevated/80 rounded-full px-4 py-2 border border-border/50">
                                <MaterialCommunityIcons name="star-circle" size={24} color={Colors.gold} />
                                <View className="ml-3">
                                    <Text className="text-gray-300 text-[10px] uppercase font-bold tracking-wider">Hero of the Match</Text>
                                    <Text className="text-white font-bold text-sm">{playerOfMatch.name} • <Text className="text-gray-300 font-normal">{playerOfMatch.scoreObj}</Text></Text>
                                </View>
                            </View>
                        ) : <View />}

                        <Text className="text-gray-400 text-xs italic">
                            See full scorecard at scorewise.app
                        </Text>
                    </View>
                </View>
            </View>
        </ViewShot>
    );
});
