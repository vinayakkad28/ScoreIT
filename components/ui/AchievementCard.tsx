// components/ui/AchievementCard.tsx
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withSequence,
    withTiming
} from 'react-native-reanimated';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Colors } from '../../constants/colors';
import { twMerge } from 'tailwind-merge';

export interface AchievementCardProps {
    title: string;
    date: string;
    sport: string;
    iconName: keyof typeof MaterialCommunityIcons.glyphMap;
    isLocked?: boolean;
    className?: string;
    animateOnMount?: boolean;
}

export function AchievementCard({
    title,
    date,
    sport,
    iconName,
    isLocked = false,
    className,
    animateOnMount = false
}: AchievementCardProps) {

    const scale = useSharedValue(animateOnMount ? 0.5 : 1);
    const rotation = useSharedValue(0);

    useEffect(() => {
        if (animateOnMount && !isLocked) {
            scale.value = withSpring(1, { damping: 10, stiffness: 100 });
            rotation.value = withSequence(
                withTiming(-10, { duration: 100 }),
                withTiming(10, { duration: 100 }),
                withTiming(0, { duration: 100 })
            );
        }
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { scale: scale.value },
            { rotateZ: `${rotation.value}deg` }
        ]
    }));

    const bgStyle = isLocked ? "bg-bgSurface border-border opacity-60" : "bg-bgElevated border-brand/30 shadow-lg";
    const iconColor = isLocked ? Colors.textMuted : Colors.gold;
    const textColor = isLocked ? "text-textMuted" : "text-textPrimary";

    return (
        <Animated.View
            className={twMerge(`w-36 h-48 rounded-xl border p-4 items-center justify-between mr-4`, bgStyle, className)}
            style={animatedStyle}
        >
            {isLocked && (
                <View className="absolute top-2 right-2">
                    <MaterialCommunityIcons name="lock" size={12} color={Colors.textMuted} />
                </View>
            )}

            <View className="flex-1 items-center justify-center">
                <View className={`w-16 h-16 rounded-full items-center justify-center mb-3 ${isLocked ? 'bg-bgInput' : 'bg-brand/10'}`}>
                    <MaterialCommunityIcons name={iconName} size={32} color={iconColor} />
                </View>
                <Text className={`${textColor} font-bold text-sm text-center tracking-tight leading-tight`} numberOfLines={2}>
                    {title}
                </Text>
            </View>

            <View className="w-full items-center pt-3 border-t border-border/50">
                <Text className="text-textSecondary text-[10px] font-semibold uppercase tracking-wider mb-0.5">
                    {sport}
                </Text>
                <Text className="text-textMuted text-[10px]">
                    {isLocked ? 'Locked' : date}
                </Text>
            </View>
        </Animated.View>
    );
}
