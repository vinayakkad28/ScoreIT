CREATE TYPE user_role AS ENUM ('fan','scorekeeper','manager','organizer','admin');
CREATE TYPE verification_status AS ENUM ('unverified','pending','verified');

CREATE TABLE profiles (
  id                  UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username            TEXT UNIQUE NOT NULL CHECK (username ~ '^[a-z0-9_]{3,30}$'),
  display_name        TEXT NOT NULL,
  bio                 TEXT,
  avatar_url          TEXT,
  cover_url           TEXT,
  country_code        CHAR(2),
  city                TEXT,
  location            GEOGRAPHY(Point,4326),  -- for proximity search
  role                user_role DEFAULT 'fan',
  verification_status verification_status DEFAULT 'unverified',
  reputation_score    INTEGER DEFAULT 0,
  total_matches_scored INTEGER DEFAULT 0,
  accuracy_rating     NUMERIC(4,2) DEFAULT 100.00,
  preferred_sports    TEXT[] DEFAULT '{}',
  preferred_language  CHAR(2) DEFAULT 'en',
  push_token          TEXT,
  is_looking_for_team BOOLEAN DEFAULT false,
  is_available        BOOLEAN DEFAULT true,
  is_pro              BOOLEAN DEFAULT false,
  pro_expires_at      TIMESTAMPTZ,
  stripe_customer_id  TEXT,
  search_vector       TSVECTOR,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

-- Fast lookups
CREATE INDEX idx_profiles_username     ON profiles(username);
CREATE INDEX idx_profiles_location     ON profiles USING GIST(location);
CREATE INDEX idx_profiles_search       ON profiles USING GIN(search_vector);
CREATE INDEX idx_profiles_sports       ON profiles USING GIN(preferred_sports);

-- Auto-update search vector
CREATE OR REPLACE FUNCTION update_profile_search_vector() RETURNS trigger AS $$
BEGIN
  NEW.search_vector := to_tsvector('english',
    coalesce(NEW.display_name,'') || ' ' ||
    coalesce(NEW.username,'') || ' ' ||
    coalesce(NEW.city,''));
  RETURN NEW;
END; $$ LANGUAGE plpgsql;

CREATE TRIGGER profile_search_trigger BEFORE INSERT OR UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_profile_search_vector();
