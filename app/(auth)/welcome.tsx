// app/(auth)/welcome.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../../components/ui/Button';
import { Colors } from '../../constants/colors';
import { Image } from 'expo-image';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function WelcomeScreen() {
    const router = useRouter();

    return (
        <View className="flex-1 bg-bg relative">
            {/* Background Graphic/Image placeholder */}
            <View className="absolute inset-0 opacity-20 bg-brandDim" />

            <View className="flex-1 justify-center items-center px-8 z-10 pt-20">
                <Animated.View entering={FadeInDown.duration(800).delay(200)} className="w-24 h-24 mb-6 rounded-3xl bg-brand items-center justify-center shadow-lg shadow-brand/50">
                    <Text className="text-white font-black text-4xl tracking-tighter">SW</Text>
                </Animated.View>

                <Animated.Text entering={FadeInDown.duration(800).delay(400)} className="text-textPrimary text-4xl font-extrabold text-center tracking-tight mb-4 leading-tight">
                    SCORE<Text className="text-brandLight">WISE</Text>
                </Animated.Text>

                <Animated.Text entering={FadeInDown.duration(800).delay(600)} className="text-textSecondary text-xl text-center mb-12">
                    Your sports career, documented.
                </Animated.Text>

                <Animated.View entering={FadeInDown.duration(800).delay(800)} className="w-full gap-4 mt-12">
                    <Button
                        label="Get Started"
                        onPress={() => router.push('/(auth)/sign-up')}
                        variant="primary"
                        size="xl"
                        fullWidth
                    />
                    <Button
                        label="Sign In"
                        onPress={() => router.push('/(auth)/sign-in')}
                        variant="secondary"
                        size="xl"
                        fullWidth
                    />
                </Animated.View>
            </View>
        </View>
    );
}
