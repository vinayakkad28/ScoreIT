// scripts/seedSports.ts
import { ALL_SPORT_CONFIGS } from '../sports';
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''; // Needs service role key to bypass RLS

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function seed() {
    console.log('Seeding 10 sports...');
    for (const config of ALL_SPORT_CONFIGS) {
        const { data, error } = await supabase.from('sports').upsert({
            slug: config.slug,
            name: config.name,
            template_type: config.template_type,
            config: config,
            icon_name: config.icon,
            color: config.color,
        }, { onConflict: 'slug' });

        if (error) {
            console.error(`Error seeding ${config.slug}:`, error.message);
        } else {
            console.log(`✅ Seeded ${config.name}`);
        }
    }
    console.log('Finished seeding sports.');
}

seed();
