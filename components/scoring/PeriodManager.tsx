import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useScoreEngine } from '../../hooks/useScoreEngine';
import { Button } from '../ui/Button';

export function PeriodManager() {
    const { config, currentPeriod, nextPeriod } = useScoreEngine();

    if (!config) return null;

    return (
        <View className="bg-surface-dark p-4 rounded-xl border border-border-dark mt-4">
            <Text className="text-text-secondary text-sm font-semibold uppercase mb-4">Period Management</Text>

            <View className="flex-row items-center justify-between">
                <View>
                    <Text className="text-text-primary font-semibold text-lg">Current: {config.periods?.label} {currentPeriod}</Text>
                    {config.periods?.count && currentPeriod >= config.periods.count && (
                        <Text className="text-warning text-sm mt-1">Final regular period</Text>
                    )}
                </View>

                <Button
                    variant="outline"
                    onPress={nextPeriod}
                    label={currentPeriod >= (config.periods?.count || 1)
                        ? `Start ${config.periods?.overtime_label || 'Overtime'}`
                        : `Start Next ${config.periods?.label}`}
                />
            </View>
        </View>
    );
}
