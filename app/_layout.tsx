import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { I18nextProvider } from 'react-i18next';

import { queryClient } from '../lib/queryClient';
import '../global.css';
import i18n from '../lib/i18n';
import { useAuth } from '../hooks/useAuth';

export default function RootLayout() {
    const { initialized, session } = useAuth();

    if (!initialized) {
        return null; // Or a splash screen component
    }

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <QueryClientProvider client={queryClient}>
                <I18nextProvider i18n={i18n}>
                    <Stack screenOptions={{ headerShown: false }}>
                        {!session ? (
                            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
                        ) : (
                            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                        )}
                        <Stack.Screen name="+not-found" options={{ title: 'Oops!' }} />
                    </Stack>
                </I18nextProvider>
            </QueryClientProvider>
        </GestureHandlerRootView>
    );
}
