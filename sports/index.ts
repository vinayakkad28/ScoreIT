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
import { icehockeyConfig } from './icehockey';
import { americanFootballConfig } from './american_football';
import { handballConfig } from './handball';
import { waterPoloConfig } from './water_polo';
import { netballConfig } from './netball';
import { baseballConfig } from './baseball';
import { squashConfig } from './squash';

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
    icehockeyConfig,
    americanFootballConfig,
    handballConfig,
    waterPoloConfig,
    netballConfig,
    baseballConfig,
    squashConfig,
];

export function getSportConfig(slug: string) {
    return ALL_SPORT_CONFIGS.find(c => c.slug === slug);
}
