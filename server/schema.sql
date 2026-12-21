CREATE TABLE IF NOT EXISTS msgs (
  id TEXT PRIMARY KEY,
  kidId TEXT, kidName TEXT, thread TEXT, frm TEXT, text TEXT,
  hasAudio INTEGER DEFAULT 0, hasImage INTEGER DEFAULT 0, mime TEXT, device TEXT, kind TEXT,
  ts INTEGER, heard INTEGER DEFAULT 0, deleted INTEGER DEFAULT 0, u INTEGER
);
CREATE INDEX IF NOT EXISTS msgs_u ON msgs(u);
CREATE TABLE IF NOT EXISTS subs (endpoint TEXT PRIMARY KEY, sub TEXT, role TEXT, created INTEGER);
CREATE TABLE IF NOT EXISTS status (kid TEXT, device TEXT, name TEXT, rep TEXT, ts INTEGER, PRIMARY KEY (kid, device));
CREATE TABLE IF NOT EXISTS control (kid TEXT PRIMARY KEY, until INTEGER, msg TEXT, ts INTEGER);
-- まなモン カート：iPad どうしを つなぐ へや（10ぷんで けす）
CREATE TABLE IF NOT EXISTS kart_rooms (id TEXT PRIMARY KEY, host TEXT, kid TEXT, offer TEXT, answer TEXT, guest TEXT, ts INTEGER);
