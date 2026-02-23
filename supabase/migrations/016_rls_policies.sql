-- Create basic Role Level Security policies
-- Ensure the extension exists

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE score_entries ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can read everyone, but only edit themselves
CREATE POLICY "Public profiles are viewable by everyone."
  ON profiles FOR SELECT
  USING ( true );

CREATE POLICY "Users can update own profile."
  ON profiles FOR UPDATE
  USING ( auth.uid() = id );

-- Organizations: Public read, admin update
CREATE POLICY "Organizations are viewable by everyone."
  ON organizations FOR SELECT
  USING ( true );

-- Events: Public read
CREATE POLICY "Events are viewable by everyone."
  ON events FOR SELECT
  USING ( true );

-- Score Entries: Everyone can read scores
CREATE POLICY "Scores are viewable by everyone."
  ON score_entries FOR SELECT
  USING ( true );

-- Score Entries: Scorekeepers can insert scores
-- (This assumes scorekeepers have a specific role or are assigned in 'scorekeepers' table)
CREATE POLICY "Scorekeepers can insert scores."
  ON score_entries FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM scorekeepers
      WHERE scorekeepers.event_id = score_entries.event_id
      AND scorekeepers.user_id = auth.uid()
      AND scorekeepers.status = 'accepted'
    )
  );
