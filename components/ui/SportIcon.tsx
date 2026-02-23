import React from 'react';
import { View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { twMerge } from 'tailwind-merge';

interface SportIconProps {
    name: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
    color?: string;
    size?: number;
    className?: string;
}

export function SportIcon({ name, color = '#FFFFFF', size = 24, className }: SportIconProps) {
    return (
        <View
            className={twMerge('items-center justify-center rounded-full', className)}
            style={{ width: size + 16, height: size + 16, backgroundColor: typeof color === 'string' ? `${color}30` : 'rgba(255,255,255,0.1)' }}
        >
            <MaterialCommunityIcons name={name} size={size} color={color} />
        </View>
    );
}
