// components/ui/Badge.tsx
import React from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../../constants/colors';
import { twMerge } from 'tailwind-merge';

export interface BadgeProps {
    label: string;
    variant?: 'status' | 'tier' | 'role' | 'sport';
    statusType?: 'live' | 'upcoming' | 'completed';
    tierType?: 'gold' | 'silver' | 'bronze';
    sportColor?: string;
    icon?: React.ReactNode;
    className?: string;
}

export function Badge({
    label,
    variant = 'status',
    statusType = 'completed',
    tierType = 'bronze',
    sportColor = Colors.brand,
    icon,
    className
}: BadgeProps) {

    const getStyles = () => {
        let base = "flex-row items-center rounded-full px-2 py-0.5";

        if (variant === 'status') {
            if (statusType === 'live') base += " bg-success/20 border border-success/30";
            else if (statusType === 'upcoming') base += " bg-info/20 border border-info/30";
            else base += " bg-bgElevated border border-border";
        } else if (variant === 'tier') {
            if (tierType === 'gold') base += " bg-yellow-500/20 border border-yellow-500/30";
            else if (tierType === 'silver') base += " bg-gray-400/20 border border-gray-400/30";
            else base += " bg-amber-700/20 border border-amber-700/30";
        } else if (variant === 'role') {
            base += " bg-brand/20 border border-brand/30";
        } else if (variant === 'sport') {
            base += " border";
        }

        return twMerge(base, className);
    };

    const getDynamicStyle = () => {
        if (variant === 'sport') {
            return { backgroundColor: `${sportColor}33`, borderColor: `${sportColor}4D` }; // 20% and 30% opacity respectively
        }
        return {};
    };

    const getTextColor = () => {
        if (variant === 'status') {
            if (statusType === 'live') return "text-success";
            if (statusType === 'upcoming') return "text-info";
            return "text-textSecondary";
        } else if (variant === 'tier') {
            if (tierType === 'gold') return "text-yellow-500";
            if (tierType === 'silver') return "text-gray-300";
            return "text-amber-600";
        } else if (variant === 'role') {
            return "text-brandLight";
        } else if (variant === 'sport') {
            return "text-textPrimary";
        }
        return "text-textPrimary";
    };

    return (
        <View className={getStyles()} style={getDynamicStyle()}>
            {icon && <View className="mr-1">{icon}</View>}
            <Text className={`${getTextColor()} text-[10px] uppercase font-bold tracking-wider`}>
                {label}
            </Text>
        </View>
    );
}

/* 
Storybook Test Render:
<Badge label="Live" variant="status" statusType="live" />
*/
