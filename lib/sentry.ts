// lib/sentry.ts
import * as Sentry from '@sentry/react-native';

export const initSentry = () => {
    if (!process.env.EXPO_PUBLIC_SENTRY_DSN) {
        console.warn('Sentry DSN not found, skipping initialization');
        return;
    }

    Sentry.init({
        dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
        tracesSampleRate: 1.0,
        enableNativeCrashHandling: true,
    });
};

export const captureException = (error: Error, extraInfo?: Record<string, any>) => {
    console.error(error);
    Sentry.captureException(error, { extra: extraInfo });
};
