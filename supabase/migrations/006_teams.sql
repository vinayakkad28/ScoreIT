CREATE TABLE teams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  short_name TEXT,
  logo_url TEXT,
  color_primary TEXT,
  color_secondary TEXT,
  sport_id UUID NOT NULL REFERENCES sports(id),
  organization_id UUID REFERENCES organizations(id),
  country_code CHAR(2),
  city TEXT,
  founded_year INTEGER,
  follower_count INTEGER DEFAULT 0,
  created_by UUID REFERENCES profiles(id),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_teams_sport ON teams(sport_id);
CREATE INDEX idx_teams_organization ON teams(organization_id);
CREATE INDEX idx_teams_country ON teams(country_code);
