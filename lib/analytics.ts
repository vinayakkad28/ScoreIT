// lib/analytics.ts
// Minimal analytics stub

export const Analytics = {
    init: () => {
        console.log('[Analytics] Initialized');
    },

    logEvent: (eventName: string, properties?: Record<string, any>) => {
        console.log(`[Analytics Event] ${eventName}`, properties);
    },

    setUserId: (userId: string | null) => {
        console.log(`[Analytics] Set User ID: ${userId}`);
    },

    setUserProperties: (properties: Record<string, any>) => {
        console.log(`[Analytics] Set User Properties:`, properties);
    }
};
