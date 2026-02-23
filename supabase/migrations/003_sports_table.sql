CREATE TABLE sports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  template_type template_type NOT NULL,
  config JSONB NOT NULL DEFAULT '{}',
  icon_name TEXT,
  color TEXT DEFAULT '#1A3C6E',
  player_label TEXT DEFAULT 'Player',
  team_label TEXT DEFAULT 'Team',
  is_team_sport BOOLEAN DEFAULT true,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_sports_slug ON sports(slug);
CREATE INDEX idx_sports_active ON sports(is_active);
