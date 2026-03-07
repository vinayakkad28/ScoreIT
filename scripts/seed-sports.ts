/**
 * Seed all sport configs into the Supabase sports table.
 *
 * Usage:
 *   SUPABASE_URL=https://xxx.supabase.co SUPABASE_SERVICE_KEY=your_service_key bun scripts/seed-sports.ts
 *
 * Requires service role key (bypasses RLS) — get it from:
 *   Supabase Dashboard → Project Settings → API → service_role key
 */

import { createClient } from '@supabase/supabase-js';
import { ALL_SPORT_CONFIGS } from '../sports/index';

const supabaseUrl = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !serviceKey) {
    console.error('Error: set SUPABASE_URL and SUPABASE_SERVICE_KEY env vars');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey);

// Icon mapping for sports that use simplified icon names in their config
const ICON_OVERRIDES: Record<string, string> = {
    cricket: 'cricket',
    football: 'soccer',
    basketball: 'basketball',
    tennis: 'tennis',
    badminton: 'badminton',
    tabletennis: 'table-tennis',
    volleyball: 'volleyball',
    rugby: 'rugby',
    kabaddi: 'kabaddi',
    futsal: 'soccer',
    icehockey: 'hockey-sticks',
    american_football: 'football',
    handball: 'handball',
    water_polo: 'swim',
    netball: 'basketball',
    baseball: 'baseball',
    squash: 'racquetball',
};

// Color overrides for sports that use Colors.* references which aren't string literals
const COLOR_OVERRIDES: Record<string, string> = {
    cricket: '#22C55E',
    football: '#3B82F6',
    basketball: '#F97316',
    tennis: '#84CC16',
    badminton: '#A78BFA',
    tabletennis: '#34D399',
    volleyball: '#FBBF24',
    rugby: '#F87171',
    kabaddi: '#FB923C',
    futsal: '#60A5FA',
    icehockey: '#60A5FA',
    american_football: '#A3E635',
    handball: '#FB7185',
    water_polo: '#38BDF8',
    netball: '#F472B6',
    baseball: '#FBBF24',
    squash: '#A78BFA',
};

// Template type mapping (some sports use 'team_simple' which maps to 'timed_halves' for DB compat)
// After migration 014, 'team_simple' and 'individual_head2head' are supported directly.
const rows = ALL_SPORT_CONFIGS.map((config, index) => ({
    slug: config.slug,
    name: config.name,
    template_type: config.template_type,
    config: config,  // Full config object stored as JSONB
    icon_name: ICON_OVERRIDES[config.slug] ?? (config as any).icon ?? 'trophy',
    color: COLOR_OVERRIDES[config.slug] ?? config.color ?? '#3B82F6',
    is_team_sport: (config.max_players ?? 2) > 2,
    is_active: true,
    sort_order: index + 1,
}));

async function seed() {
    console.log(`Seeding ${rows.length} sports...`);

    const { data, error } = await supabase
        .from('sports')
        .upsert(rows, { onConflict: 'slug' })
        .select('slug, name');

    if (error) {
        console.error('Seed failed:', error.message);
        process.exit(1);
    }

    console.log('Seeded sports:');
    data?.forEach(s => console.log(`  ✓ ${s.name} (${s.slug})`));
    console.log('Done!');
}

seed();
