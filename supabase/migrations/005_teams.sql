CREATE TABLE teams (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name              TEXT NOT NULL,
  short_name        TEXT,
  logo_url          TEXT,
  sport_id          UUID REFERENCES sports(id) ON DELETE CASCADE,
  organization_id   UUID REFERENCES organizations(id) ON DELETE SET NULL,
  country_code      CHAR(2),
  city              TEXT,
  location          GEOGRAPHY(Point,4326),
  follower_count    INTEGER DEFAULT 0,
  is_active         BOOLEAN DEFAULT true,
  search_vector     TSVECTOR,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- Fast lookups
CREATE INDEX idx_teams_location ON teams USING GIST(location);
CREATE INDEX idx_teams_search   ON teams USING GIN(search_vector);

-- Auto-update search vector
CREATE OR REPLACE FUNCTION update_team_search_vector() RETURNS trigger AS $$
BEGIN
  NEW.search_vector := to_tsvector('english',
    coalesce(NEW.name,'') || ' ' ||
    coalesce(NEW.short_name,'') || ' ' ||
    coalesce(NEW.city,''));
  RETURN NEW;
END; $$ LANGUAGE plpgsql;

CREATE TRIGGER team_search_trigger BEFORE INSERT OR UPDATE ON teams
  FOR EACH ROW EXECUTE FUNCTION update_team_search_vector();
