// app/_layout.tsx
import '../global.css';
import { Stack, Redirect } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { QueryClientProvider } from '@tanstack/react-query';
import { I18nextProvider } from 'react-i18next';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { queryClient } from '../lib/queryClient';
import i18n from '../lib/i18n';
import { useAuth } from '../hooks/useAuth';

export default function RootLayout() {
    const { session, initialized } = useAuth();

    if (!initialized) {
        return null; // Splash screen while session resolves
    }

    if (!session) {
        return <Redirect href="/(auth)/welcome" />;
    }

    return (
        <SafeAreaProvider>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <QueryClientProvider client={queryClient}>
                    <I18nextProvider i18n={i18n}>
                        <Stack screenOptions={{ headerShown: false }}>
                            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
                            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                            <Stack.Screen name="+not-found" />
                        </Stack>
                    </I18nextProvider>
                </QueryClientProvider>
            </GestureHandlerRootView>
        </SafeAreaProvider>
    );
}
