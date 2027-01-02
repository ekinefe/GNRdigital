// All SQL for the mail_consents table (GNR-198).
import { type D1 } from '../../infra/d1.ts';

export type ConsentRow = { id: number; name: string; email: string; wording: string; createdAt: number };

/** One row per address; ticking the box again renews it. */
export async function upsertRow(db: D1, v: { name: string; email: string; wording: string }, now: number): Promise<void> {
  await db
    .prepare('INSERT INTO mail_consents (name, email, wording, created_at) VALUES (?, ?, ?, ?) ON CONFLICT(email) DO UPDATE SET name = excluded.name, wording = excluded.wording, created_at = excluded.created_at')
    .bind(v.name, v.email, v.wording, now)
    .run();
}

export async function listRows(db: D1): Promise<ConsentRow[]> {
  return (await db.prepare('SELECT id, name, email, wording, created_at AS createdAt FROM mail_consents ORDER BY created_at DESC, id DESC').all<ConsentRow>()).results;
}

export async function deleteBefore(db: D1, before: number): Promise<void> {
  await db.prepare('DELETE FROM mail_consents WHERE created_at <= ?').bind(before).run();
}

export const deleteRow = async (db: D1, id: number) => !!(await db.prepare('DELETE FROM mail_consents WHERE id = ?').bind(id).run()).meta?.changes;
