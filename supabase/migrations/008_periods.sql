CREATE TABLE periods (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  period_number INTEGER NOT NULL,
  label TEXT NOT NULL,
  status period_status DEFAULT 'pending',
  home_score INTEGER DEFAULT 0,
  away_score INTEGER DEFAULT 0,
  score_detail JSONB DEFAULT '{}',
  started_at TIMESTAMPTZ,
  ended_at TIMESTAMPTZ,
  duration_seconds INTEGER,
  UNIQUE(event_id, period_number)
);
CREATE INDEX idx_periods_event ON periods(event_id);
CREATE INDEX idx_periods_status ON periods(status);
