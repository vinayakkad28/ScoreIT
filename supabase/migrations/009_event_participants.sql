CREATE TABLE event_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  participant_type participant_type NOT NULL,
  team_id UUID REFERENCES teams(id),
  user_id UUID REFERENCES profiles(id),
  side participant_side,
  bib_number TEXT,
  lane INTEGER,
  seeding INTEGER,
  final_result TEXT,
  final_time_ms INTEGER,
  final_distance_cm INTEGER,
  rank INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_event_participants_event ON event_participants(event_id);
