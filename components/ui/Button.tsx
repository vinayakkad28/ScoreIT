import React from 'react';
import { TouchableOpacity, Text, TouchableOpacityProps, ActivityIndicator } from 'react-native';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends TouchableOpacityProps {
    variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    textClassName?: string;
    children: React.ReactNode;
}

export function Button({
    variant = 'primary',
    size = 'md',
    isLoading = false,
    leftIcon,
    rightIcon,
    className,
    textClassName,
    children,
    disabled,
    ...props
}: ButtonProps) {
    const baseClasses = 'flex-row items-center justify-center rounded-md';

    const variantClasses = {
        primary: 'bg-primary border border-transparent',
        secondary: 'bg-surface-dark border border-border-dark',
        outline: 'bg-transparent border border-border-dark',
        danger: 'bg-danger border border-transparent',
        ghost: 'bg-transparent border border-transparent',
    };

    const sizeClasses = {
        sm: 'py-2 px-4 min-h-[40px]',
        md: 'py-3 px-6 min-h-[48px]',
        lg: 'py-4 px-8 min-h-[56px]',
    };

    const textVariantClasses = {
        primary: 'text-text-primary text-[15px] font-semibold',
        secondary: 'text-text-primary text-[15px] font-medium',
        outline: 'text-text-primary text-[15px] font-medium',
        danger: 'text-text-primary text-[15px] font-semibold',
        ghost: 'text-text-secondary text-[15px] font-medium',
    };

    const containerStyle = twMerge(
        clsx(
            baseClasses,
            variantClasses[variant],
            sizeClasses[size],
            (disabled || isLoading) && 'opacity-50',
            className
        )
    );

    const textStyle = twMerge(
        clsx(textVariantClasses[variant], textClassName)
    );

    return (
        <TouchableOpacity
            className={containerStyle}
            disabled={disabled || isLoading}
            activeOpacity={0.7}
            {...props}
        >
            {isLoading ? (
                <ActivityIndicator color={variant === 'ghost' || variant === 'outline' ? '#94A3B8' : '#ffffff'} />
            ) : (
                <>
                    {leftIcon && <React.Fragment>{leftIcon}</React.Fragment>}
                    {typeof children === 'string' ? (
                        <Text className={textStyle}>{children}</Text>
                    ) : (
                        children
                    )}
                    {rightIcon && <React.Fragment>{rightIcon}</React.Fragment>}
                </>
            )}
        </TouchableOpacity>
    );
}
