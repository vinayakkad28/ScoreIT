// components/ui/SportChip.tsx
import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { twMerge } from 'tailwind-merge';

export interface SportChipProps {
    label: string;
    color: string;
    isActive: boolean;
    onPress: () => void;
    className?: string;
}

export function SportChip({ label, color, isActive, onPress, className }: SportChipProps) {

    const getContainerStyle = () => {
        let base = "flex-row items-center rounded-full px-3 py-1.5 border";

        if (isActive) {
            base += " border-transparent";
        } else {
            base += " border-border bg-bgInput";
        }

        return twMerge(base, className);
    };

    return (
        <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPress}
            className={getContainerStyle()}
            style={isActive ? { backgroundColor: color } : {}}
        >
            {!isActive && (
                <View
                    className="w-2 h-2 rounded-full mr-2"
                    style={{ backgroundColor: color }}
                />
            )}
            <Text className={`font-semibold text-xs ${isActive ? 'text-white' : 'text-textPrimary'}`}>
                {label}
            </Text>
        </TouchableOpacity>
    );
}

/* 
Storybook Test Render:
<SportChip label="Football" color="#3B82F6" isActive={true} onPress={() => {}} />
*/
