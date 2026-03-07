-- Auto-add event creator to scorekeepers when an event is created
-- This is required because the score_entries RLS policy only allows
-- inserts from users listed in the scorekeepers table for that event.
CREATE OR REPLACE FUNCTION add_creator_as_scorekeeper() RETURNS trigger AS $$
BEGIN
  IF NEW.created_by IS NOT NULL THEN
    INSERT INTO public.scorekeepers (event_id, user_id, status)
    VALUES (NEW.id, NEW.created_by, 'active')
    ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_event_created
  AFTER INSERT ON events
  FOR EACH ROW EXECUTE FUNCTION add_creator_as_scorekeeper();
