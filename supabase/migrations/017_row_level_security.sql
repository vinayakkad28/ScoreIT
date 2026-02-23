ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE score_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE scorekeepers ENABLE ROW LEVEL SECURITY;
ALTER TABLE follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE disputes ENABLE ROW LEVEL SECURITY;
ALTER TABLE roster_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE standings ENABLE ROW LEVEL SECURITY;
 
-- Profiles: public read, own update
CREATE POLICY "Public profiles are viewable" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
 
-- Events: public events viewable, own events editable
CREATE POLICY "Public events viewable" ON events FOR SELECT USING (is_public = true);
CREATE POLICY "Own events viewable" ON events FOR SELECT USING (auth.uid() = created_by);
CREATE POLICY "Authenticated users can create events" ON events FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Creators can update events" ON events FOR UPDATE USING (auth.uid() = created_by);
 
-- Score entries: event followers can read, assigned scorekeepers can write
CREATE POLICY "Score entries readable for public events" ON score_entries FOR SELECT USING (
  EXISTS (SELECT 1 FROM events WHERE events.id = score_entries.event_id AND events.is_public = true)
);
CREATE POLICY "Assigned scorekeepers can insert" ON score_entries FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM scorekeepers WHERE scorekeepers.event_id = score_entries.event_id
    AND scorekeepers.user_id = auth.uid() AND scorekeepers.status IN ('accepted', 'active'))
  AND auth.uid() = submitted_by
);
 
-- Notifications: own only
CREATE POLICY "Own notifications" ON notifications FOR ALL USING (auth.uid() = user_id);
 
-- Follows: own only
CREATE POLICY "Own follows" ON follows FOR ALL USING (auth.uid() = user_id);
