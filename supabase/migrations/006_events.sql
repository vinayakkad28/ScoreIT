CREATE TYPE event_type AS ENUM ('match','league','cup','friendly','tournament');
CREATE TYPE event_status AS ENUM ('draft','upcoming','live','paused','completed','cancelled');

CREATE TABLE events (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sport_id          UUID REFERENCES sports(id) ON DELETE CASCADE,
  organization_id   UUID REFERENCES organizations(id) ON DELETE SET NULL,
  title             TEXT,
  type              event_type NOT NULL DEFAULT 'match',
  status            event_status NOT NULL DEFAULT 'draft',
  home_team_id      UUID REFERENCES teams(id) ON DELETE SET NULL,
  away_team_id      UUID REFERENCES teams(id) ON DELETE SET NULL,
  home_score        INTEGER DEFAULT 0,
  away_score        INTEGER DEFAULT 0,
  score_detail      JSONB,
  current_period    INTEGER DEFAULT 1,
  elapsed_seconds   INTEGER DEFAULT 0,
  venue             TEXT,
  location          GEOGRAPHY(Point,4326),
  start_time        TIMESTAMPTZ,
  end_time          TIMESTAMPTZ,
  is_public         BOOLEAN DEFAULT true,
  follower_count    INTEGER DEFAULT 0,
  view_count        INTEGER DEFAULT 0,
  created_by        UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);
