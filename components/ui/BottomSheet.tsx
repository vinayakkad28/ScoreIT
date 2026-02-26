// components/ui/BottomSheet.tsx
import React, { useEffect, forwardRef, useImperativeHandle } from 'react';
import { View, Dimensions, StyleSheet, Pressable } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming,
    runOnJS
} from 'react-native-reanimated';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { Colors } from '../../constants/colors';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface BottomSheetRef {
    expand: () => void;
    close: () => void;
}

export interface BottomSheetProps {
    children: React.ReactNode;
    snapPoints?: number[]; // Percentages of screen height, e.g., [0.5, 0.9]
    onClose?: () => void;
}

export const BottomSheet = forwardRef<BottomSheetRef, BottomSheetProps>(({
    children,
    snapPoints = [0.5],
    onClose
}, ref) => {
    const activePoint = snapPoints[0];
    const targetHeight = SCREEN_HEIGHT * activePoint;

    const translateY = useSharedValue(SCREEN_HEIGHT);
    const opacity = useSharedValue(0);

    const expand = () => {
        translateY.value = withSpring(SCREEN_HEIGHT - targetHeight, { damping: 20, stiffness: 200 });
        opacity.value = withTiming(1, { duration: 300 });
    };

    const close = () => {
        translateY.value = withTiming(SCREEN_HEIGHT, { duration: 300 }, (finished) => {
            if (finished && onClose) {
                runOnJS(onClose)();
            }
        });
        opacity.value = withTiming(0, { duration: 300 });
    };

    useImperativeHandle(ref, () => ({
        expand,
        close,
    }));

    const pan = Gesture.Pan()
        .onChange((event) => {
            if (event.translationY > 0) {
                translateY.value = (SCREEN_HEIGHT - targetHeight) + event.translationY;
            } else {
                // dampen upward drag
                translateY.value = (SCREEN_HEIGHT - targetHeight) + (event.translationY * 0.2);
            }
        })
        .onEnd((event) => {
            if (event.translationY > targetHeight * 0.3 || event.velocityY > 500) {
                runOnJS(close)();
            } else {
                // snap back
                translateY.value = withSpring(SCREEN_HEIGHT - targetHeight, { damping: 20, stiffness: 200 });
            }
        });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: translateY.value }],
    }));

    const backdropStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    return (
        <View style={StyleSheet.absoluteFill} className="z-50" pointerEvents="box-none">
            {/* Backdrop */}
            <Animated.View style={[StyleSheet.absoluteFill, backdropStyle]}>
                <Pressable className="flex-1 bg-black/60" onPress={close} />
            </Animated.View>

            {/* Sheet */}
            <GestureDetector gesture={pan}>
                <Animated.View
                    style={[
                        {
                            height: SCREEN_HEIGHT,
                            width: '100%',
                            backgroundColor: Colors.bgSurface,
                            position: 'absolute',
                            top: 0,
                            borderTopLeftRadius: 24,
                            borderTopRightRadius: 24,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: -4 },
                            shadowOpacity: 0.3,
                            shadowRadius: 10,
                            elevation: 10,
                        },
                        animatedStyle,
                    ]}
                >
                    {/* Drag Handle */}
                    <View className="w-full items-center py-4">
                        <View className="w-12 h-1.5 rounded-full bg-border" />
                    </View>

                    {/* Content */}
                    <View className="flex-1">
                        {children}
                    </View>
                </Animated.View>
            </GestureDetector>
        </View>
    );
});
