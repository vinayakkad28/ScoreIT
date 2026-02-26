CREATE TYPE plan_tier AS ENUM ('free','starter','pro','elite');

CREATE TABLE organizations (
  id                      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name                    TEXT NOT NULL,
  sport_id                UUID REFERENCES sports(id) ON DELETE CASCADE,
  owner_id                UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  plan                    plan_tier DEFAULT 'free',
  stripe_subscription_id  TEXT,
  logo_url                TEXT,
  banner_url              TEXT,
  country_code            CHAR(2),
  city                    TEXT,
  location                GEOGRAPHY(Point,4326),
  verified                BOOLEAN DEFAULT false,
  follower_count          INTEGER DEFAULT 0,
  created_at              TIMESTAMPTZ DEFAULT NOW(),
  updated_at              TIMESTAMPTZ DEFAULT NOW()
);
