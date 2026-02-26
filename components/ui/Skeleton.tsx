// components/ui/Skeleton.tsx
import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
    Easing
} from 'react-native-reanimated';
import { twMerge } from 'tailwind-merge';

export function Skeleton({ className, rounded = 'md' }: { className?: string; rounded?: 'sm' | 'md' | 'lg' | 'full' }) {
    const opacity = useSharedValue(0.3);

    useEffect(() => {
        opacity.value = withRepeat(
            withTiming(0.7, { duration: 800, easing: Easing.inOut(Easing.ease) }),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

    let roundingClass = 'rounded-md';
    if (rounded === 'sm') roundingClass = 'rounded-sm';
    if (rounded === 'lg') roundingClass = 'rounded-lg';
    if (rounded === 'full') roundingClass = 'rounded-full';

    return (
        <Animated.View
            className={twMerge(`bg-border ${roundingClass}`, className)}
            style={animatedStyle}
        />
    );
}

export function SkeletonCard() {
    return (
        <View className="p-4 rounded-lg bg-bgSurface border border-border mb-3">
            <View className="flex-row items-center mb-4">
                <Skeleton className="w-[44px] h-[44px]" rounded="full" />
                <View className="ml-3 flex-1">
                    <Skeleton className="w-1/2 h-4 mb-2" />
                    <Skeleton className="w-1/3 h-3" />
                </View>
            </View>
            <Skeleton className="w-full h-16" />
        </View>
    );
}

export function SkeletonList({ count = 3 }: { count?: number }) {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <SkeletonCard key={i} />
            ))}
        </>
    );
}

export function SkeletonProfile() {
    return (
        <View className="items-center py-6">
            <Skeleton className="w-[100px] h-[100px] mb-4" rounded="full" />
            <Skeleton className="w-[150px] h-6 mb-2" />
            <Skeleton className="w-[100px] h-4 mb-6" />
            <View className="flex-row gap-4 w-full px-6">
                <Skeleton className="flex-1 h-20" />
                <Skeleton className="flex-1 h-20" />
                <Skeleton className="flex-1 h-20" />
            </View>
        </View>
    );
}
