ALTER TABLE events ADD COLUMN created_by TEXT REFERENCES users(id);
ALTER TABLE events ADD COLUMN description TEXT NOT NULL DEFAULT '';
CREATE INDEX IF NOT EXISTS idx_events_date ON events(event_date);
