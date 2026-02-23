import React, { useEffect } from 'react';
import { View, ViewProps } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming, withSequence } from 'react-native-reanimated';
import { twMerge } from 'tailwind-merge';

interface SkeletonProps extends ViewProps {
    variant?: 'rectangular' | 'circular' | 'text';
    width?: number | string;
    height?: number | string;
}

export function Skeleton({ variant = 'rectangular', width, height, className, style, ...props }: SkeletonProps) {
    const opacity = useSharedValue(0.3);

    useEffect(() => {
        opacity.value = withRepeat(
            withSequence(
                withTiming(0.7, { duration: 800 }),
                withTiming(0.3, { duration: 800 })
            ),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    const variantStyles = {
        rectangular: 'rounded-md',
        circular: 'rounded-full',
        text: 'rounded-sm h-4 w-3/4 mb-2',
    };

    return (
        <Animated.View
            style={[
                { width: width as any, height: height as any },
                animatedStyle,
                style,
            ]}
            className={twMerge('bg-surface-dark2', variantStyles[variant], className)}
            {...props}
        />
    );
}
