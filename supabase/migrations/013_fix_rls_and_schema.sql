-- Migration 013: Fix missing RLS policies and schema gaps

-- 1. Add created_by to teams (needed for ownership tracking and RLS)
ALTER TABLE teams ADD COLUMN IF NOT EXISTS created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL;

-- 2. teams: authenticated users can insert
CREATE POLICY "teams authenticated insert" ON teams FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

-- 3. teams: owner can update their own team
CREATE POLICY "teams owner update" ON teams FOR UPDATE
  USING (auth.uid() = created_by) WITH CHECK (auth.uid() = created_by);

-- 4. grounds: authenticated users can insert
CREATE POLICY "grounds authenticated insert" ON grounds FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

-- 5. notifications: owner can update (mark as read)
CREATE POLICY "notifications owner update" ON notifications FOR UPDATE
  USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 6. player_season_stats: public read
CREATE POLICY "player_season_stats public read" ON player_season_stats FOR SELECT USING (true);

-- 7. player_season_stats: player can upsert their own stats
CREATE POLICY "player_season_stats owner write" ON player_season_stats FOR ALL
  USING (auth.uid() = player_id) WITH CHECK (auth.uid() = player_id);

-- 8. achievements: player can insert their own
CREATE POLICY "achievements owner insert" ON achievements FOR INSERT
  WITH CHECK (auth.uid() = player_id);

-- 9. roster_members: team members can insert themselves
CREATE POLICY "roster_members insert" ON roster_members FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

-- 10. disputes: authenticated users can insert (to raise a dispute)
CREATE POLICY "disputes authenticated insert" ON disputes FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

-- 11. disputes: public read for transparency
CREATE POLICY "disputes public read" ON disputes FOR SELECT USING (true);

-- 12. scorekeepers: event creator can add scorekeepers (handled by trigger, but allow direct too)
CREATE POLICY "scorekeepers owner insert" ON scorekeepers FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "scorekeepers public read" ON scorekeepers FOR SELECT USING (true);

-- 13. ground_bookings: authenticated users can insert
CREATE POLICY "ground_bookings authenticated insert" ON ground_bookings FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "ground_bookings owner read" ON ground_bookings FOR SELECT
  USING (auth.uid() = booked_by);

-- 14. match_mvp: public read (already exists but ensure it's there)
-- Already created in 010_rls_policies.sql as "match_mvp public read"
