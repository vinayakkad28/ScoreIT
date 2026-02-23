CREATE TABLE scorekeepers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id),
  status scorekeeper_status DEFAULT 'invited',
  is_primary BOOLEAN DEFAULT true,
  invited_by UUID REFERENCES profiles(id),
  accepted_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  reputation_delta INTEGER DEFAULT 0,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(event_id, user_id)
);
CREATE INDEX idx_scorekeepers_event ON scorekeepers(event_id);
CREATE INDEX idx_scorekeepers_user ON scorekeepers(user_id);
CREATE INDEX idx_scorekeepers_status ON scorekeepers(status);
