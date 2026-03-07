import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useScoreEngine } from '../../stores/scoreEngine';
import { ActionButton } from './ActionButton';
import { ScoringAction } from '../../types/sport';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../constants/colors';

interface ScoringInterfaceProps {
    homeTeamName?: string;
    awayTeamName?: string;
    onEventEnd?: () => void;
}

export function ScoringInterface({ homeTeamName = 'Home', awayTeamName = 'Away', onEventEnd }: ScoringInterfaceProps) {
    const {
        sportConfig: config,
        homeScore,
        awayScore,
        currentPeriod,
        timeline,
        unsyncedLogs: offlineQueue,
        recordAction,
        undoLastAction,
        nextPeriod,
    } = useScoreEngine();

    if (!config) {
        return (
            <View className="flex-1 items-center justify-center bg-bg">
                <MaterialCommunityIcons name="alert-circle-outline" size={48} color={Colors.textMuted} />
                <Text className="text-textSecondary text-lg mt-3">No sport config loaded.</Text>
            </View>
        );
    }

    const handleAction = (action: ScoringAction, teamId: 'home' | 'away') => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        recordAction(action, teamId);
    };

    const handleUndo = () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        undoLastAction();
    };

    const handleNextPeriod = () => {
        const nextLabel = currentPeriod >= config.periods.count
            ? (config.periods.overtime_label || 'Overtime')
            : `${config.periods.label} ${currentPeriod + 1}`;

        Alert.alert(
            `End ${config.periods.label} ${currentPeriod}`,
            `Start ${nextLabel}?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Confirm',
                    onPress: () => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                        nextPeriod();
                    }
                },
            ]
        );
    };

    const recentEvents = [...timeline].reverse().slice(0, 3);
    const pendingCount = offlineQueue.length;

    return (
        <View className="flex-1 bg-bg">
            {/* Sticky Score Header */}
            <View className="bg-bgSurface px-4 pt-4 pb-3 border-b border-border">
                {/* Offline indicator */}
                {pendingCount > 0 && (
                    <View className="flex-row items-center justify-center mb-2">
                        <MaterialCommunityIcons name="cloud-sync-outline" size={14} color={Colors.warning} />
                        <Text className="text-warning text-xs ml-1">{pendingCount} pending sync</Text>
                    </View>
                )}

                {/* Score row */}
                <View className="flex-row items-center justify-between">
                    <View className="flex-1 items-center">
                        <Text className="text-textSecondary text-xs font-bold uppercase tracking-wider mb-1" numberOfLines={1}>
                            {homeTeamName}
                        </Text>
                        <Text className="text-textPrimary font-black" style={{ fontSize: 52, lineHeight: 60 }}>
                            {homeScore}
                        </Text>
                    </View>

                    <View className="items-center px-3">
                        <Text className="text-textMuted text-xs uppercase font-semibold mb-1">
                            {config.periods.label} {currentPeriod}
                        </Text>
                        <Text className="text-textSecondary font-bold text-2xl">–</Text>
                        <View className="w-2 h-2 rounded-full bg-danger mt-1" />
                    </View>

                    <View className="flex-1 items-center">
                        <Text className="text-textSecondary text-xs font-bold uppercase tracking-wider mb-1" numberOfLines={1}>
                            {awayTeamName}
                        </Text>
                        <Text className="text-textPrimary font-black" style={{ fontSize: 52, lineHeight: 60 }}>
                            {awayScore}
                        </Text>
                    </View>
                </View>
            </View>

            {/* Two-Column Action Grid — NO TOGGLE */}
            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* Column headers */}
                <View className="flex-row border-b border-border bg-bgElevated">
                    <View className="flex-1 py-2 items-center border-r border-border">
                        <Text className="text-brandLight text-xs font-bold uppercase tracking-widest">
                            {homeTeamName}
                        </Text>
                    </View>
                    <View className="flex-1 py-2 items-center">
                        <Text className="text-danger text-xs font-bold uppercase tracking-widest">
                            {awayTeamName}
                        </Text>
                    </View>
                </View>

                {/* Action rows — each action appears in both columns */}
                <View className="flex-row">
                    {/* Home column */}
                    <View className="flex-1 p-2 border-r border-border gap-2">
                        {config.scoring_actions.map((action) => (
                            <ActionButton
                                key={`home-${action.id}`}
                                action={action}
                                onPress={() => handleAction(action, 'home')}
                            />
                        ))}
                    </View>

                    {/* Away column */}
                    <View className="flex-1 p-2 gap-2">
                        {config.scoring_actions.map((action) => (
                            <ActionButton
                                key={`away-${action.id}`}
                                action={action}
                                onPress={() => handleAction(action, 'away')}
                            />
                        ))}
                    </View>
                </View>

                {/* Period control */}
                <View className="mx-4 my-3">
                    <TouchableOpacity
                        onPress={handleNextPeriod}
                        className="bg-bgElevated border border-borderLight rounded-xl py-4 px-6 flex-row items-center justify-between"
                        activeOpacity={0.8}
                    >
                        <Text className="text-textSecondary font-semibold text-sm">
                            End {config.periods.label} {currentPeriod}
                        </Text>
                        <View className="flex-row items-center">
                            <Text className="text-brandLight font-bold text-sm mr-2">
                                {currentPeriod >= config.periods.count
                                    ? (config.periods.overtime_label || 'Overtime')
                                    : `${config.periods.label} ${currentPeriod + 1}`}
                            </Text>
                            <MaterialCommunityIcons name="arrow-right" size={18} color={Colors.brandLight} />
                        </View>
                    </TouchableOpacity>
                </View>

                {/* Recent events */}
                {recentEvents.length > 0 && (
                    <View className="mx-4 mb-4">
                        <Text className="text-textMuted text-xs font-semibold uppercase tracking-wider mb-2">Recent</Text>
                        {recentEvents.map((entry) => (
                            <View key={entry.id} className="flex-row items-center py-1.5">
                                <View className={`w-1.5 h-1.5 rounded-full mr-2 ${entry.target_side === 'home' ? 'bg-brandLight' : 'bg-danger'}`} />
                                <Text className="text-textSecondary text-sm">
                                    {entry.target_side === 'home' ? homeTeamName : awayTeamName}
                                    {' · '}
                                    {entry.action_label}
                                </Text>
                            </View>
                        ))}
                    </View>
                )}

                {/* Undo bar */}
                {timeline.length > 0 && (
                    <View className="mx-4 mb-6">
                        <TouchableOpacity
                            onPress={handleUndo}
                            className="flex-row items-center justify-center bg-warning/10 border border-warning/30 rounded-xl py-3"
                            activeOpacity={0.8}
                        >
                            <MaterialCommunityIcons name="undo" size={18} color={Colors.warning} />
                            <Text className="text-warning font-semibold text-sm ml-2">Undo Last Action</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </ScrollView>
        </View>
    );
}
