// components/ui/Card.tsx
import React from 'react';
import { View, Pressable, StyleSheet, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { twMerge } from 'tailwind-merge';

export interface CardProps {
    children: React.ReactNode;
    variant?: 'default' | 'elevated' | 'ghost';
    onPress?: () => void;
    className?: string;
    style?: ViewStyle;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function Card({ children, variant = 'default', onPress, className, style }: CardProps) {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }]
    }));

    const handlePressIn = () => {
        if (onPress) scale.value = withSpring(0.97, { damping: 15, stiffness: 300 });
    };

    const handlePressOut = () => {
        if (onPress) scale.value = withSpring(1, { damping: 15, stiffness: 300 });
    };

    const getContainerStyles = () => {
        let base = "rounded-lg overflow-hidden";

        switch (variant) {
            case 'default': base += " bg-bgSurface border border-border"; break;
            case 'elevated': base += " bg-bgElevated shadow-lg dropdown-shadow"; break;
            case 'ghost': base += " bg-transparent"; break;
        }

        return twMerge(base, className);
    };

    if (onPress) {
        return (
            <AnimatedPressable
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                className={getContainerStyles()}
                style={[animatedStyle, style]}
            >
                {children}
            </AnimatedPressable>
        );
    }

    return (
        <View className={getContainerStyles()} style={style}>
            {children}
        </View>
    );
}

/* 
Storybook Test Render:
<Card variant="default" onPress={() => {}} className="p-4">
  <Text>Card Content</Text>
</Card>
*/
