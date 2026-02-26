CREATE TYPE target_side AS ENUM ('home','away');

CREATE TABLE score_entries (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id          UUID REFERENCES events(id) ON DELETE CASCADE,
  action_id         TEXT NOT NULL,
  action_label      TEXT NOT NULL,
  action_category   TEXT NOT NULL,
  target_side       target_side NOT NULL,
  player_id         UUID REFERENCES profiles(id) ON DELETE SET NULL,
  player_name       TEXT,
  value             INTEGER NOT NULL,
  is_negative       BOOLEAN DEFAULT false,
  period            INTEGER NOT NULL,
  elapsed_seconds   INTEGER NOT NULL,
  submitted_by      UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  client_timestamp  TIMESTAMPTZ NOT NULL,
  synced_from_offline BOOLEAN DEFAULT false,
  is_corrected      BOOLEAN DEFAULT false,
  created_at        TIMESTAMPTZ DEFAULT NOW()
);
