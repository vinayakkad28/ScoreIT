CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sport_id UUID NOT NULL REFERENCES sports(id),
  organization_id UUID REFERENCES organizations(id),
  title TEXT NOT NULL,
  event_type event_type DEFAULT 'match',
  status event_status DEFAULT 'draft',
  home_team_id UUID REFERENCES teams(id),
  away_team_id UUID REFERENCES teams(id),
  home_score INTEGER DEFAULT 0,
  away_score INTEGER DEFAULT 0,
  score_detail JSONB DEFAULT '{}',
  current_period INTEGER DEFAULT 0,
  current_period_label TEXT,
  elapsed_seconds INTEGER DEFAULT 0,
  venue TEXT,
  venue_city TEXT,
  venue_country CHAR(2),
  venue_lat DECIMAL(9,6),
  venue_lng DECIMAL(9,6),
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ,
  is_public BOOLEAN DEFAULT true,
  follower_count INTEGER DEFAULT 0,
  view_count INTEGER DEFAULT 0,
  share_count INTEGER DEFAULT 0,
  round TEXT,
  leg TEXT,
  notes TEXT,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_events_sport ON events(sport_id);
CREATE INDEX idx_events_status ON events(status);
CREATE INDEX idx_events_start_time ON events(start_time DESC);
CREATE INDEX idx_events_organization ON events(organization_id);
CREATE INDEX idx_events_home_team ON events(home_team_id);
CREATE INDEX idx_events_away_team ON events(away_team_id);
CREATE INDEX idx_events_created_by ON events(created_by);
CREATE INDEX idx_events_public_status ON events(is_public, status);
