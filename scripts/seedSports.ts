import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { footballConfig } from '../sports/football';
import { basketballConfig } from '../sports/basketball';
import { cricketConfig } from '../sports/cricket';
import { tennisConfig } from '../sports/tennis';
import { volleyballConfig } from '../sports/volleyball';
import { rugbyConfig } from '../sports/rugby';
import { icehockeyConfig } from '../sports/icehockey';
import { baseballConfig } from '../sports/baseball';
import { tableTennisConfig } from '../sports/table_tennis';
import { badmintonConfig } from '../sports/badminton';
import { americanFootballConfig } from '../sports/american_football';
import { handballConfig } from '../sports/handball';
import { waterPoloConfig } from '../sports/water_polo';
import { squashConfig } from '../sports/squash';
import { netballConfig } from '../sports/netball';

dotenv.config({ path: '../.env.local' });

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase URL or Service Role Key');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const sports = [
    footballConfig,
    basketballConfig,
    cricketConfig,
    tennisConfig,
    volleyballConfig,
    rugbyConfig,
    icehockeyConfig,
    baseballConfig,
    tableTennisConfig,
    badmintonConfig,
    americanFootballConfig,
    handballConfig,
    waterPoloConfig,
    squashConfig,
    netballConfig
];

async function seedSports() {
    console.log('Seeding sports...');

    for (const [index, sport] of sports.entries()) {
        // Generate an ID for seeding based on slug if needed or just let DB generate if id is omitted.
        // The configs have a placeholder id, we will remove it when inserting to let Postgres use uuid_generate_v4(),
        // OR we will create consistent UUIDs for them based on simple string logic, but let's just let the DB handle ID.
        const { id, ...sportData } = sport;

        // We update if the slug exists, otherwise insert
        const { data, error } = await supabase
            .from('sports')
            .upsert(
                {
                    name: sportData.name,
                    slug: sportData.slug,
                    template_type: sportData.template_type as any,
                    config: JSON.parse(JSON.stringify(sportData)),
                    sort_order: index
                },
                { onConflict: 'slug' }
            );

        if (error) {
            console.error(`Failed to insert ${sportData.name}:`, error.message);
        } else {
            console.log(`Successfully seeded ${sportData.name}`);
        }
    }

    console.log('Finished seeding sports.');
}

seedSports();
