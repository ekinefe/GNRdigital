// People who agreed to get email later (GNR-198). A consent lasts 12 months, as the box says; older ones are deleted
// whenever the list is read or added to, so an expired address is never shown.
import { type D1 } from '../../infra/d1.ts';
import { deleteBefore, deleteRow, listRows, upsertRow } from './repository.ts';

export const CONSENT_SECONDS = 365 * 24 * 60 * 60;
const seconds = (ms: number) => Math.floor(ms / 1000);

export async function recordConsent(db: D1, person: { name: string; email: string }, wording: string, now = Date.now()): Promise<void> {
  await deleteBefore(db, seconds(now) - CONSENT_SECONDS);
  await upsertRow(db, { ...person, wording }, seconds(now));
}

export async function adminConsents(db: D1, now = Date.now()) {
  await deleteBefore(db, seconds(now) - CONSENT_SECONDS);
  return (await listRows(db)).map((c) => ({ ...c, until: c.createdAt + CONSENT_SECONDS }));
}

/** The person withdrew (or I no longer need the address). */
export const removeConsent = (db: D1, id: number) => deleteRow(db, id);
