CREATE TABLE score_entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  period_id UUID REFERENCES periods(id),
  action_id TEXT NOT NULL,
  action_label TEXT NOT NULL,
  action_category TEXT NOT NULL,
  target_side participant_side,
  team_id UUID REFERENCES teams(id),
  player_id UUID REFERENCES profiles(id),
  player_name TEXT,
  value INTEGER NOT NULL DEFAULT 0,
  is_negative BOOLEAN DEFAULT false,
  elapsed_seconds INTEGER,
  detail JSONB DEFAULT '{}',
  is_corrected BOOLEAN DEFAULT false,
  corrected_by UUID REFERENCES profiles(id),
  correction_reason TEXT,
  submitted_by UUID NOT NULL REFERENCES profiles(id),
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  client_timestamp TIMESTAMPTZ,
  synced_from_offline BOOLEAN DEFAULT false
);
CREATE INDEX idx_score_entries_event ON score_entries(event_id);
CREATE INDEX idx_score_entries_period ON score_entries(period_id);
CREATE INDEX idx_score_entries_submitted_at ON score_entries(submitted_at);
CREATE INDEX idx_score_entries_event_time ON score_entries(event_id, submitted_at);
