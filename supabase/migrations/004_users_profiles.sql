CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  username TEXT UNIQUE,
  bio TEXT,
  avatar_url TEXT,
  country_code CHAR(2),
  role user_role DEFAULT 'fan',
  verification_status verification_status DEFAULT 'unverified',
  reputation_score INTEGER DEFAULT 0,
  total_events_scored INTEGER DEFAULT 0,
  accuracy_rating DECIMAL(4,2) DEFAULT 0,
  preferred_sports UUID[],
  preferred_language TEXT DEFAULT 'en',
  push_token TEXT,
  dark_mode BOOLEAN DEFAULT true,
  notifications_enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_profiles_username ON profiles(username);
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE UNIQUE INDEX idx_profiles_push_token ON profiles(push_token) WHERE push_token IS NOT NULL;
