-- Materialized view — refreshed after each match completion
CREATE MATERIALIZED VIEW player_career_stats AS
SELECT
  se.submitted_by           AS player_id,
  e.sport_id,
  COUNT(DISTINCT e.id)      AS matches_played,
  SUM(CASE WHEN se.action_category='score' AND NOT se.is_negative THEN se.value ELSE 0 END) AS total_score_contribution,
  SUM(CASE WHEN se.action_id='wicket' THEN 1 ELSE 0 END)       AS total_wickets,
  SUM(CASE WHEN se.action_id='run'    THEN se.value ELSE 0 END) AS total_runs,
  SUM(CASE WHEN se.action_id='goal'   THEN 1 ELSE 0 END)       AS total_goals,
  SUM(CASE WHEN se.action_id='assist' THEN 1 ELSE 0 END)       AS total_assists,
  MAX(e.start_time)         AS last_match_at
FROM score_entries se
JOIN events e ON e.id = se.event_id
WHERE NOT se.is_corrected
GROUP BY se.submitted_by, e.sport_id;

CREATE UNIQUE INDEX ON player_career_stats(player_id, sport_id);
