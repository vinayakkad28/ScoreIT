-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE sports ENABLE ROW LEVEL SECURITY;
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE score_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE player_season_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_mvp ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE roster_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE disputes ENABLE ROW LEVEL SECURITY;
ALTER TABLE grounds ENABLE ROW LEVEL SECURITY;
ALTER TABLE ground_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE scorekeepers ENABLE ROW LEVEL SECURITY;

-- 1. Public readable tables
CREATE POLICY "profiles public read" ON profiles FOR SELECT USING (true);
CREATE POLICY "sports public read" ON sports FOR SELECT USING (true);
CREATE POLICY "organizations public read" ON organizations FOR SELECT USING (true);
CREATE POLICY "teams public read" ON teams FOR SELECT USING (true);
CREATE POLICY "events public read" ON events FOR SELECT USING (is_public = true);
CREATE POLICY "score_entries public read" ON score_entries FOR SELECT USING (true);
CREATE POLICY "match_mvp public read" ON match_mvp FOR SELECT USING (true);
CREATE POLICY "achievements public read" ON achievements FOR SELECT USING (true);
CREATE POLICY "roster_members public read" ON roster_members FOR SELECT USING (true);
CREATE POLICY "grounds public read" ON grounds FOR SELECT USING (true);

-- 2. Owner write policies (simplified for spec)
CREATE POLICY "profiles owner write" ON profiles FOR ALL USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE POLICY "organizations owner write" ON organizations FOR ALL USING (auth.uid() = owner_id) WITH CHECK (auth.uid() = owner_id);
-- Events can be created/edited by their creator
CREATE POLICY "events owner write" ON events FOR ALL USING (auth.uid() = created_by) WITH CHECK (auth.uid() = created_by);
-- Follows managed by user
CREATE POLICY "follows owner write" ON follows FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "notifications owner read" ON notifications FOR SELECT USING (auth.uid() = user_id);

-- 3. score_entries: ONLY assigned scorekeepers can INSERT, NO UPDATE/DELETE
CREATE POLICY "score entries insert" ON score_entries FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM scorekeepers sk
      WHERE sk.event_id = score_entries.event_id
        AND sk.user_id  = auth.uid()
        AND sk.status   = 'active'
    )
  );

-- No UPDATE or DELETE policy on score_entries = physically impossible to change past scores
