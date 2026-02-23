import React from 'react';
import { View, Text } from 'react-native';
import { ScoringAction } from '../../types/sport';
import { ActionButton } from './ActionButton';

interface ActionGridProps {
    actions: ScoringAction[];
    onActionPress: (action: ScoringAction) => void;
    disabled?: boolean;
}

export function ActionGrid({ actions, onActionPress, disabled }: ActionGridProps) {
    // Group actions by category if wanted, or just simple grid
    const scoreActions = actions.filter(a => a.category === 'score');
    const otherActions = actions.filter(a => a.category !== 'score');

    return (
        <View className="flex-1 w-full p-4">
            {scoreActions.length > 0 && (
                <View className="mb-6">
                    <Text className="text-text-secondary text-sm font-semibold uppercase mb-3">Scoring</Text>
                    <View className="flex-row flex-wrap gap-3">
                        {scoreActions.map(action => (
                            <ActionButton
                                key={action.id}
                                action={action}
                                onPress={onActionPress}
                                disabled={disabled}
                                className="w-[calc(33.33%-8px)] aspect-square"
                            />
                        ))}
                    </View>
                </View>
            )}

            {otherActions.length > 0 && (
                <View>
                    <Text className="text-text-secondary text-sm font-semibold uppercase mb-3">Events & Penalties</Text>
                    <View className="flex-row flex-wrap gap-3">
                        {otherActions.map(action => (
                            <ActionButton
                                key={action.id}
                                action={action}
                                onPress={onActionPress}
                                disabled={disabled}
                                className="w-[calc(25%-9px)] aspect-square"
                            />
                        ))}
                    </View>
                </View>
            )}
        </View>
    );
}
