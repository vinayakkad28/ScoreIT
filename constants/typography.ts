// constants/typography.ts
export const Typography = {
    // Display — hero numbers, big scores
    display2xl: { fontSize: 72, fontWeight: '800' as const, letterSpacing: -2 },
    displayXl: { fontSize: 56, fontWeight: '800' as const, letterSpacing: -1.5 },
    displayLg: { fontSize: 40, fontWeight: '700' as const, letterSpacing: -1 },

    // Headings
    h1: { fontSize: 32, fontWeight: '700' as const, letterSpacing: -0.5 },
    h2: { fontSize: 26, fontWeight: '700' as const, letterSpacing: -0.3 },
    h3: { fontSize: 22, fontWeight: '600' as const },
    h4: { fontSize: 18, fontWeight: '600' as const },

    // Body
    bodyLg: { fontSize: 17, fontWeight: '400' as const, lineHeight: 26 },
    body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
    bodySm: { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },

    // UI
    label: { fontSize: 12, fontWeight: '600' as const, letterSpacing: 0.8, textTransform: 'uppercase' as const },
    caption: { fontSize: 11, fontWeight: '400' as const },
    tabLabel: { fontSize: 10, fontWeight: '600' as const },

    // Monospace (stats, scores)
    score: { fontSize: 64, fontWeight: '800' as const, fontVariant: ['tabular-nums'] },
    scoreSm: { fontSize: 36, fontWeight: '700' as const, fontVariant: ['tabular-nums'] },
    stat: { fontSize: 28, fontWeight: '700' as const, fontVariant: ['tabular-nums'] },
};
