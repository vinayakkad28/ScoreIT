import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScoringAction } from '../../types/sport';
import { twMerge } from 'tailwind-merge';

interface ActionButtonProps {
    action: ScoringAction;
    onPress: (action: ScoringAction) => void;
    disabled?: boolean;
    className?: string;
}

export function ActionButton({ action, onPress, disabled, className }: ActionButtonProps) {
    // We use the action's configured color if available, or default to generic surface
    const buttonColor = action.color || '#3B82F6';

    return (
        <TouchableOpacity
            onPress={() => onPress(action)}
            disabled={disabled}
            activeOpacity={0.7}
            style={{ borderColor: buttonColor }}
            className={twMerge(
                'border-2 rounded-xl p-3 flex-col items-center justify-center bg-surface-dark bg-opacity-90',
                disabled && 'opacity-50',
                className
            )}
        >
            <View style={{ backgroundColor: `${buttonColor}20` }} className="p-2 rounded-full mb-1">
                <MaterialCommunityIcons name={action.icon as any} size={24} color={buttonColor} />
            </View>
            <Text className="text-text-primary text-[13px] font-semibold text-center" numberOfLines={1}>
                {action.label}
            </Text>
            {action.value > 0 && action.category === 'score' && (
                <Text className="text-text-secondary text-[11px] mt-0.5">
                    {action.short_label}
                </Text>
            )}
        </TouchableOpacity>
    );
}
