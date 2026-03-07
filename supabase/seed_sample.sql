-- seed_sample.sql
-- Run AFTER migrations and after seed-sports.ts has populated the sports table.
-- This seeds realistic sample data for testing all screens.
--
-- NOTE: This uses Supabase's gen_random_uuid() and references the sports table by slug.
-- Run this in the Supabase SQL editor or via: psql $DATABASE_URL -f supabase/seed_sample.sql

-- ============================================================
-- SAMPLE TEAMS (8 teams across 3 sports)
-- ============================================================
INSERT INTO teams (id, name, short_name, sport_id, city, is_active)
VALUES
  ('11111111-0000-0000-0000-000000000001', 'Manchester Red', 'MAN RED', (SELECT id FROM sports WHERE slug = 'football'), 'Manchester', true),
  ('11111111-0000-0000-0000-000000000002', 'London Blue FC', 'LON BLUE', (SELECT id FROM sports WHERE slug = 'football'), 'London', true),
  ('11111111-0000-0000-0000-000000000003', 'Arsenal Stars', 'ARS', (SELECT id FROM sports WHERE slug = 'football'), 'London', true),
  ('11111111-0000-0000-0000-000000000004', 'Chelsea Warriors', 'CHE', (SELECT id FROM sports WHERE slug = 'football'), 'Chelsea', true),
  ('11111111-0000-0000-0000-000000000005', 'Mumbai Blazers', 'MUM', (SELECT id FROM sports WHERE slug = 'cricket'), 'Mumbai', true),
  ('11111111-0000-0000-0000-000000000006', 'Delhi Capitals CC', 'DEL', (SELECT id FROM sports WHERE slug = 'cricket'), 'Delhi', true),
  ('11111111-0000-0000-0000-000000000007', 'LA Lakers B-Ball', 'LAL', (SELECT id FROM sports WHERE slug = 'basketball'), 'Los Angeles', true),
  ('11111111-0000-0000-0000-000000000008', 'Chicago Bulls B-Ball', 'CHI', (SELECT id FROM sports WHERE slug = 'basketball'), 'Chicago', true)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- SAMPLE EVENTS (matches: 2 live, 4 completed, 1 upcoming)
-- ============================================================
INSERT INTO events (id, sport_id, type, status, home_team_id, away_team_id, home_score, away_score, current_period, is_public, title, start_time, end_time)
VALUES
  -- Live matches
  ('22222222-0000-0000-0000-000000000001',
   (SELECT id FROM sports WHERE slug = 'football'),
   'friendly', 'live',
   '11111111-0000-0000-0000-000000000001',
   '11111111-0000-0000-0000-000000000002',
   2, 1, 1, true,
   'Manchester Red vs London Blue FC',
   NOW() - INTERVAL '45 minutes', NULL),

  ('22222222-0000-0000-0000-000000000002',
   (SELECT id FROM sports WHERE slug = 'cricket'),
   'friendly', 'live',
   '11111111-0000-0000-0000-000000000005',
   '11111111-0000-0000-0000-000000000006',
   145, 3, 1, true,
   'Mumbai Blazers vs Delhi Capitals CC',
   NOW() - INTERVAL '2 hours', NULL),

  -- Completed matches
  ('22222222-0000-0000-0000-000000000003',
   (SELECT id FROM sports WHERE slug = 'football'),
   'friendly', 'completed',
   '11111111-0000-0000-0000-000000000003',
   '11111111-0000-0000-0000-000000000004',
   3, 2, 2, true,
   'Arsenal Stars vs Chelsea Warriors',
   NOW() - INTERVAL '2 days', NOW() - INTERVAL '1 day 22 hours'),

  ('22222222-0000-0000-0000-000000000004',
   (SELECT id FROM sports WHERE slug = 'basketball'),
   'friendly', 'completed',
   '11111111-0000-0000-0000-000000000007',
   '11111111-0000-0000-0000-000000000008',
   98, 87, 4, true,
   'LA Lakers vs Chicago Bulls',
   NOW() - INTERVAL '3 days', NOW() - INTERVAL '2 days 21 hours'),

  ('22222222-0000-0000-0000-000000000005',
   (SELECT id FROM sports WHERE slug = 'football'),
   'friendly', 'completed',
   '11111111-0000-0000-0000-000000000001',
   '11111111-0000-0000-0000-000000000003',
   1, 1, 2, true,
   'Manchester Red vs Arsenal Stars',
   NOW() - INTERVAL '5 days', NOW() - INTERVAL '4 days 22 hours'),

  ('22222222-0000-0000-0000-000000000006',
   (SELECT id FROM sports WHERE slug = 'cricket'),
   'friendly', 'completed',
   '11111111-0000-0000-0000-000000000006',
   '11111111-0000-0000-0000-000000000005',
   189, 176, 2, true,
   'Delhi Capitals CC vs Mumbai Blazers',
   NOW() - INTERVAL '7 days', NOW() - INTERVAL '6 days 20 hours'),

  -- Upcoming match
  ('22222222-0000-0000-0000-000000000007',
   (SELECT id FROM sports WHERE slug = 'football'),
   'friendly', 'upcoming',
   '11111111-0000-0000-0000-000000000002',
   '11111111-0000-0000-0000-000000000004',
   0, 0, 1, true,
   'London Blue FC vs Chelsea Warriors',
   NOW() + INTERVAL '2 days', NULL)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- SAMPLE GROUNDS (6 playing venues)
-- ============================================================
INSERT INTO grounds (id, name, description, price_per_hour, sport_ids, verified)
VALUES
  ('33333333-0000-0000-0000-000000000001',
   'Downtown Turf 1',
   'Premium artificial turf pitch with floodlights. Ideal for 5-a-side and 7-a-side football.',
   1200, ARRAY['football', 'futsal'], true),

  ('33333333-0000-0000-0000-000000000002',
   'City Cricket Ground A',
   'Full-size cricket pitch with professional wicket preparation and practice nets.',
   2500, ARRAY['cricket'], true),

  ('33333333-0000-0000-0000-000000000003',
   'The Sports Arena - Court 1',
   'Indoor multi-sport court with sprung wood flooring. Great for basketball and volleyball.',
   800, ARRAY['basketball', 'volleyball', 'netball'], false),

  ('33333333-0000-0000-0000-000000000004',
   'Riverside Badminton Hall',
   '6 professional badminton courts with shuttle service available. Also suitable for table tennis.',
   400, ARRAY['badminton', 'tabletennis'], true),

  ('33333333-0000-0000-0000-000000000005',
   'East End Astroturf',
   'Large 11-a-side astroturf pitch with changing rooms and showers.',
   2000, ARRAY['football', 'rugby', 'american_football'], false),

  ('33333333-0000-0000-0000-000000000006',
   'Lakeside Tennis Club',
   '4 clay courts and 2 hard courts. Club-standard facilities with coaching available.',
   600, ARRAY['tennis', 'squash'], true)
ON CONFLICT (id) DO NOTHING;
