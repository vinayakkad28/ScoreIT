import React from 'react';
import { View, ViewProps, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

interface CardProps extends ViewProps {
    children?: React.ReactNode;
    className?: string;
    onPress?: () => void;
    elevated?: boolean;
}

export function Card({ children, className, onPress, elevated, style, ...props }: CardProps) {
    if (onPress) {
        return (
            <TouchableOpacity
                onPress={onPress}
                className={twMerge('bg-surface-dark rounded-xl border border-border-dark overflow-hidden', elevated && 'shadow-md shadow-black/20', className)}
                {...(props as unknown as TouchableOpacityProps)}
            >
                {children}
            </TouchableOpacity>
        );
    }

    return (
        <View
            className={twMerge('bg-surface-dark rounded-xl border border-border-dark overflow-hidden', elevated && 'shadow-md shadow-black/20', className)}
            style={style}
            {...props}
        >
            {children}
        </View>
    );
}
