import React from 'react';
import { View, Text, ViewProps } from 'react-native';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface BadgeProps extends ViewProps {
    variant?: 'live' | 'success' | 'warning' | 'default';
    children: React.ReactNode;
}

export function Badge({ variant = 'default', className, children, ...props }: BadgeProps) {
    const variantStyles = {
        live: 'bg-live-glow border-live text-live',
        success: 'bg-success/20 border-success text-success',
        warning: 'bg-warning/20 border-warning text-warning',
        default: 'bg-surface-dark2 border-border-dark text-text-secondary',
    };

    const containerStyle = twMerge(
        clsx('px-2 py-1 rounded-sm border items-center justify-center', variantStyles[variant].split(' ').slice(0, 2).join(' '), className)
    );

    const textStyle = twMerge(
        clsx('text-[12px] font-semibold uppercase', variantStyles[variant].split(' ')[2])
    );

    return (
        <View className={containerStyle} {...props}>
            <Text className={textStyle}>{children}</Text>
        </View>
    );
}
