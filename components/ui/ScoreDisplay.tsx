// components/ui/ScoreDisplay.tsx
import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSequence,
    withSpring,
    withRepeat,
    withTiming,
    Easing
} from 'react-native-reanimated';
import { Colors } from '../../constants/colors';

export interface ScoreDisplayProps {
    homeTeamName: string;
    awayTeamName: string;
    homeScore: number;
    awayScore: number;
    periodLabel: string;
    isLive?: boolean;
}

function AnimatedNumber({ value }: { value: number }) {
    const scale = useSharedValue(1);
    const [displayValue, setDisplayValue] = useState(value);

    useEffect(() => {
        if (value !== displayValue) {
            scale.value = withSequence(
                withSpring(1.3, { damping: 10, stiffness: 400 }),
                withSpring(1, { damping: 10, stiffness: 400 })
            );
            setDisplayValue(value);
        }
    }, [value, displayValue]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }]
    }));

    return (
        <Animated.Text
            className="text-textPrimary text-6xl font-extrabold px-4 text-center"
            style={[animatedStyle, { fontVariant: ['tabular-nums'] }]}
        >
            {displayValue}
        </Animated.Text>
    );
}

function LivePulse() {
    const opacity = useSharedValue(0.3);

    useEffect(() => {
        opacity.value = withRepeat(
            withTiming(1, { duration: 800, easing: Easing.inOut(Easing.ease) }),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value
    }));

    return (
        <View className="flex-row items-center justify-center bg-bgElevated rounded-full px-3 py-1 mb-4 border border-border self-center">
            <Animated.View
                className="w-2 h-2 rounded-full bg-success mr-2 shadow-sm shadow-success"
                style={animatedStyle}
            />
            <Text className="text-success text-xs font-bold uppercase tracking-wider">Live</Text>
        </View>
    );
}

export function ScoreDisplay({
    homeTeamName,
    awayTeamName,
    homeScore,
    awayScore,
    periodLabel,
    isLive = false
}: ScoreDisplayProps) {

    return (
        <View className="w-full bg-bgSurface p-6 border-b border-border items-center">

            {isLive ? <LivePulse /> : (
                <View className="bg-bgElevated rounded-full px-4 py-1.5 mb-4 border border-border">
                    <Text className="text-textSecondary text-xs font-bold uppercase tracking-wider">{periodLabel}</Text>
                </View>
            )}

            <View className="flex-row w-full justify-between items-center">
                {/* Home Team */}
                <View className="flex-1 items-center">
                    <Text className="text-textSecondary text-xs uppercase tracking-wider font-semibold mb-2">Home</Text>
                    <Text className="text-textPrimary font-bold text-lg text-center leading-tight" numberOfLines={2}>
                        {homeTeamName}
                    </Text>
                </View>

                {/* Score Center */}
                <View className="flex-row items-center justify-center px-4">
                    <AnimatedNumber value={homeScore} />
                    <Text className="text-textMuted text-3xl font-light mx-2">-</Text>
                    <AnimatedNumber value={awayScore} />
                </View>

                {/* Away Team */}
                <View className="flex-1 items-center">
                    <Text className="text-textSecondary text-xs uppercase tracking-wider font-semibold mb-2">Away</Text>
                    <Text className="text-textPrimary font-bold text-lg text-center leading-tight" numberOfLines={2}>
                        {awayTeamName}
                    </Text>
                </View>
            </View>
        </View>
    );
}
