CREATE TYPE template_type AS ENUM (
  'innings_based',      -- cricket
  'timed_halves',       -- football, basketball, handball, futsal
  'set_based',          -- tennis, badminton, table_tennis, volleyball
  'raid_based',         -- kabaddi
  'half_based_contact'  -- rugby
);

CREATE TABLE sports (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug          TEXT UNIQUE NOT NULL,
  name          TEXT NOT NULL,
  template_type template_type NOT NULL,
  config        JSONB NOT NULL,  -- full SportConfig object
  icon_name     TEXT,
  color         TEXT NOT NULL DEFAULT '#3B82F6',
  is_team_sport BOOLEAN DEFAULT true,
  player_label  TEXT DEFAULT 'Player',
  team_label    TEXT DEFAULT 'Team',
  is_active     BOOLEAN DEFAULT true,
  sort_order    INTEGER DEFAULT 100,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);
