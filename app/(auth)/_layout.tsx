// app/(auth)/_layout.tsx
import { useEffect } from 'react';
import { Stack, useRouter } from 'expo-router';
import { useAuthStore } from '../../stores/authStore';

export default function AuthLayout() {
    const { session, initialized } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        if (!initialized) return;
        if (session) {
            router.replace('/(tabs)' as any);
        }
    }, [session, initialized]);

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="welcome" />
            <Stack.Screen name="sign-in" />
            <Stack.Screen name="sign-up" />
            <Stack.Screen name="onboarding" />
        </Stack>
    );
}
