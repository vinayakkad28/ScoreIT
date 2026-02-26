// components/ui/Button.tsx
import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Space, Radius } from '../../constants/spacing';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface ButtonProps {
    label: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    isLoading?: boolean;
    isDisabled?: boolean;
    fullWidth?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    className?: string; // allow tailwind override
}

export function Button({
    label,
    onPress,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    isDisabled = false,
    fullWidth = false,
    leftIcon,
    rightIcon,
    className,
}: ButtonProps) {

    const handlePress = () => {
        if (isDisabled || isLoading) return;
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
    };

    const getContainerStyles = () => {
        let base = "flex-row items-center justify-center rounded-lg";

        // Size variants
        switch (size) {
            case 'sm': base += " px-3 py-1.5"; break;
            case 'md': base += " px-4 py-2.5"; break;
            case 'lg': base += " px-6 py-3.5"; break;
            case 'xl': base += " px-8 py-4"; break;
        }

        // Color variants
        switch (variant) {
            case 'primary': base += " bg-brand"; break;
            case 'secondary': base += " bg-bgElevated"; break;
            case 'ghost': base += " bg-transparent"; break;
            case 'danger': base += " bg-danger"; break;
            case 'outline': base += " bg-transparent border border-border"; break;
        }

        if (fullWidth) base += " w-full";
        if (isDisabled) base += " opacity-40";

        return twMerge(base, className);
    };

    const getTextStyles = () => {
        let base = "font-semibold";

        switch (size) {
            case 'sm': base += " text-xs"; break;
            case 'md': base += " text-sm"; break;
            case 'lg': base += " text-base"; break;
            case 'xl': base += " text-lg"; break;
        }

        switch (variant) {
            case 'primary': case 'danger': base += " text-textPrimary"; break;
            case 'secondary': case 'outline': case 'ghost': base += " text-textPrimary"; break;
        }

        return base;
    };

    return (
        <TouchableOpacity
            onPress={handlePress}
            disabled={isDisabled || isLoading}
            activeOpacity={0.8}
            className={getContainerStyles()}
        >
            {isLoading ? (
                <ActivityIndicator color={variant === 'primary' || variant === 'danger' ? '#fff' : Colors.brand} size="small" />
            ) : (
                <>
                    {leftIcon && <View className="mr-2">{leftIcon}</View>}
                    <Text className={getTextStyles()}>{label}</Text>
                    {rightIcon && <View className="ml-2">{rightIcon}</View>}
                </>
            )}
        </TouchableOpacity>
    );
}

/* 
Storybook Test Render:
<Button label="Get Started" onPress={() => {}} variant="primary" size="lg" fullWidth />
*/
