-- People who ticked the optional "you may email me" box on a form (GNR-198), listed in the admin panel.
-- Kept apart from contact_messages because a message is deleted earlier than the consent runs out (12 months).
-- wording is the sentence they agreed to and created_at is when: together the record of the consent.
CREATE TABLE mail_consents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name TEXT NOT NULL,
  wording TEXT NOT NULL,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);
