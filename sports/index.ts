import { cricketConfig } from './cricket';
import { footballConfig } from './football';
import { basketballConfig } from './basketball';
import { tennisConfig } from './tennis';
import { badmintonConfig } from './badminton';
import { tableTennisConfig } from './table_tennis';
import { volleyballConfig } from './volleyball';
import { rugbyConfig } from './rugby';
import { kabaddiConfig } from './kabaddi';
import { futsalConfig } from './futsal';

export const ALL_SPORT_CONFIGS = [
    cricketConfig,
    footballConfig,
    basketballConfig,
    tennisConfig,
    badmintonConfig,
    tableTennisConfig,
    volleyballConfig,
    rugbyConfig,
    kabaddiConfig,
    futsalConfig,
];

export function getSportConfig(slug: string) {
    return ALL_SPORT_CONFIGS.find(c => c.slug === slug);
}
