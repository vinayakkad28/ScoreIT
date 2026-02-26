// components/ui/OfflineBanner.tsx
import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
    Easing
} from 'react-native-reanimated';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useNetInfo } from '@react-native-community/netinfo';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function OfflineBanner() {
    const netInfo = useNetInfo();
    const insets = useSafeAreaInsets();
    const isOffline = netInfo.isConnected === false;

    const heightAnim = useSharedValue(0);

    useEffect(() => {
        if (isOffline) {
            heightAnim.value = withTiming(38, { duration: 300, easing: Easing.out(Easing.ease) });
        } else {
            heightAnim.value = withTiming(0, { duration: 300, easing: Easing.in(Easing.ease) });
        }
    }, [isOffline]);

    const animatedStyle = useAnimatedStyle(() => ({
        height: heightAnim.value,
        opacity: heightAnim.value > 0 ? 1 : 0,
    }));

    if (netInfo.isConnected === null) return null; // Initializing

    return (
        <Animated.View
            style={[{ paddingTop: Math.max(0, insets.top - 20) }, animatedStyle]}
            className="bg-warning w-full overflow-hidden justify-center items-center flex-row"
        >
            <MaterialCommunityIcons name="wifi-off" size={14} color="#000" />
            <Text className="text-black font-semibold text-xs ml-2 uppercase tracking-wide">
                No connection — scoring continues
            </Text>
        </Animated.View>
    );
}
