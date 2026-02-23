import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useScoreEngine } from '../../hooks/useScoreEngine';
import { ActionGrid } from './ActionGrid';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface ScoringInterfaceProps {
    onEventEnd?: () => void;
}

export function ScoringInterface({ onEventEnd }: ScoringInterfaceProps) {
    const {
        config,
        homeScore,
        awayScore,
        currentPeriod,
        recordAction,
        undoLastAction,
        nextPeriod
    } = useScoreEngine();

    // The active team context for the action grid
    // Simple toggle for now: assume action affects Home or Away directly based on toggle
    const [activeTeamId, setActiveTeamId] = React.useState<'home' | 'away'>('home');

    if (!config) {
        return (
            <View className="flex-1 items-center justify-center bg-background-dark">
                <Text className="text-text-primary text-lg">No sport loaded.</Text>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-background-dark">
            {/* Top Scoreboard Area */}
            <View className="bg-surface-dark px-4 py-6 border-b border-border-dark flex-row justify-between items-center">
                {/* Home Team */}
                <TouchableOpacity
                    className={`flex-1 items-center p-3 rounded-lg border-2 ${activeTeamId === 'home' ? 'border-primary-light bg-primary-light/10' : 'border-transparent'}`}
                    onPress={() => setActiveTeamId('home')}
                >
                    <Text className="text-text-secondary font-medium uppercase mb-1">Home</Text>
                    <Text className="text-text-primary text-5xl font-bold">{homeScore}</Text>
                </TouchableOpacity>

                {/* Center Info */}
                <View className="items-center px-4">
                    <Text className="text-text-secondary text-sm mb-1 uppercase font-semibold">
                        {config.periods?.label} {currentPeriod}
                    </Text>
                    <Text className="text-text-primary text-xl font-bold font-mono">
                        {config.score_display.separator}
                    </Text>
                </View>

                {/* Away Team */}
                <TouchableOpacity
                    className={`flex-1 items-center p-3 rounded-lg border-2 ${activeTeamId === 'away' ? 'border-primary-light bg-primary-light/10' : 'border-transparent'}`}
                    onPress={() => setActiveTeamId('away')}
                >
                    <Text className="text-text-secondary font-medium uppercase mb-1">Away</Text>
                    <Text className="text-text-primary text-5xl font-bold">{awayScore}</Text>
                </TouchableOpacity>
            </View>

            {/* Control Bar */}
            <View className="flex-row items-center justify-between px-6 py-3 bg-surface-dark2 border-b border-border-dark">
                <TouchableOpacity onPress={undoLastAction} className="flex-row items-center">
                    <MaterialCommunityIcons name="undo" size={20} color="#94A3B8" />
                    <Text className="text-text-secondary font-medium ml-2">Undo</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={nextPeriod} className="flex-row items-center">
                    <Text className="text-primary-light font-bold mr-2">Next {config.periods?.label}</Text>
                    <MaterialCommunityIcons name="arrow-right" size={20} color="#3B82F6" />
                </TouchableOpacity>
            </View>

            {/* Action Grid */}
            <View className="flex-1">
                <ActionGrid
                    actions={config.scoring_actions}
                    onActionPress={(action) => recordAction(action, activeTeamId)}
                />
            </View>
        </View>
    );
}
