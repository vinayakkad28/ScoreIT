CREATE TABLE disputes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  score_entry_id UUID REFERENCES score_entries(id),
  raised_by UUID NOT NULL REFERENCES profiles(id),
  assigned_to UUID REFERENCES profiles(id),
  status dispute_status DEFAULT 'open',
  reason TEXT NOT NULL,
  resolution TEXT,
  resolved_by UUID REFERENCES profiles(id),
  resolved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_disputes_event ON disputes(event_id);
CREATE INDEX idx_disputes_status ON disputes(status);
