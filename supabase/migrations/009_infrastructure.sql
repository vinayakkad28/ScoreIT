CREATE TABLE player_season_stats (
  player_id UUID REFERENCES profiles(id),
  sport_id UUID REFERENCES sports(id),
  season_year INTEGER,
  matches_played INTEGER DEFAULT 0,
  total_score_contribution INTEGER DEFAULT 0,
  total_wickets INTEGER DEFAULT 0,
  total_runs INTEGER DEFAULT 0,
  total_goals INTEGER DEFAULT 0,
  total_assists INTEGER DEFAULT 0,
  PRIMARY KEY (player_id, sport_id, season_year)
);

CREATE TABLE match_mvp (
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  player_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  sport_id UUID REFERENCES sports(id) ON DELETE CASCADE,
  reason TEXT,
  PRIMARY KEY (event_id)
);

CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  player_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  achievement_type TEXT NOT NULL,
  sport_id UUID REFERENCES sports(id) ON DELETE CASCADE,
  value INTEGER,
  earned_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE follows (
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, entity_type, entity_id)
);

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  data JSONB,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE roster_members (
  team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT,
  jersey_number INTEGER,
  position TEXT,
  is_active BOOLEAN DEFAULT true,
  PRIMARY KEY (team_id, user_id)
);

CREATE TABLE disputes (
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  raised_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  resolved_by UUID REFERENCES auth.users(id),
  resolution TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (event_id, raised_by)
);

CREATE TABLE grounds (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  photos TEXT[],
  location GEOGRAPHY(Point,4326),
  price_per_hour NUMERIC,
  available_slots JSONB,
  sport_ids TEXT[],
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE ground_bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ground_id UUID REFERENCES grounds(id) ON DELETE CASCADE,
  team_id UUID REFERENCES teams(id) ON DELETE SET NULL,
  booked_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  amount NUMERIC NOT NULL,
  stripe_payment_intent_id TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE scorekeepers (
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (event_id, user_id)
);
