import React, { forwardRef } from 'react';
import { TextInput, View, Text, TextInputProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

export interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    containerClassName?: string;
}

export const Input = forwardRef<TextInput, InputProps>(
    ({ label, error, leftIcon, rightIcon, className, containerClassName, ...props }, ref) => {
        return (
            <View className={twMerge('w-full mb-4', containerClassName)}>
                {label && (
                    <Text className="text-text-secondary text-sm font-medium mb-1.5">{label}</Text>
                )}
                <View
                    className={twMerge(
                        'flex-row items-center bg-surface-dark border border-border-dark rounded-md px-3 h-12',
                        error && 'border-danger',
                        props.editable === false && 'opacity-50',
                        className
                    )}
                >
                    {leftIcon && <View className="mr-2">{leftIcon}</View>}
                    <TextInput
                        ref={ref}
                        className="flex-1 text-text-primary h-full items-center text-[15px]"
                        placeholderTextColor="#64748B"
                        {...props}
                    />
                    {rightIcon && <View className="ml-2">{rightIcon}</View>}
                </View>
                {error && <Text className="text-danger text-xs mt-1.5">{error}</Text>}
            </View>
        );
    }
);
Input.displayName = 'Input';
