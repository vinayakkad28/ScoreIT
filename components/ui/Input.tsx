// components/ui/Input.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { Colors } from '../../constants/colors';
import { twMerge } from 'tailwind-merge';

export interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    maxLength?: number;
    className?: string;
}

export function Input({
    label,
    error,
    leftIcon,
    rightIcon,
    maxLength,
    className,
    value,
    style,
    onFocus,
    onBlur,
    ...rest
}: InputProps) {
    const [isFocused, setIsFocused] = useState(false);

    const handleFocus = (e: any) => {
        setIsFocused(true);
        if (onFocus) onFocus(e);
    };

    const handleBlur = (e: any) => {
        setIsFocused(false);
        if (onBlur) onBlur(e);
    };

    const getContainerStyle = () => {
        let base = "flex-row items-center border rounded-lg bg-bgInput px-3 h-[48px]";

        if (error) {
            base += " border-danger";
        } else if (isFocused) {
            base += " border-brand";
        } else {
            base += " border-border";
        }

        return twMerge(base, className);
    };

    return (
        <View className="mb-4">
            {label && (
                <View className="flex-row justify-between mb-1.5">
                    <Text className="text-textSecondary text-xs font-semibold tracking-wide uppercase">
                        {label}
                    </Text>
                    {maxLength && (
                        <Text className="text-textMuted text-xs">
                            {(value?.length || 0)}/{maxLength}
                        </Text>
                    )}
                </View>
            )}

            <View className={getContainerStyle()}>
                {leftIcon && <View className="mr-2">{leftIcon}</View>}

                <TextInput
                    value={value}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className="flex-1 text-textPrimary text-base pb-1 pt-1"
                    placeholderTextColor={Colors.textMuted}
                    maxLength={maxLength}
                    style={style}
                    {...rest}
                />

                {rightIcon && <View className="ml-2">{rightIcon}</View>}
            </View>

            {error && (
                <Text className="text-danger text-xs mt-1.5 ml-1">
                    {error}
                </Text>
            )}
        </View>
    );
}

/* 
Storybook Test Render:
<Input label="Username" placeholder="Enter username" />
*/
