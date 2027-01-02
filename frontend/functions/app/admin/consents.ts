// Mailing list in the admin panel (GNR-198). GET /api/admin/consents lists who agreed to get email;
// POST /api/admin/consents/:id { action: 'delete' } takes one off. Every handler starts with requireAdmin.
import { adminConsents, removeConsent } from '../../domain/consents/actions.ts';
import { dbOf } from '../../infra/d1.ts';
import { idOf, jsonNoStore, readJson, validId } from '../../infra/http.ts';
import { requireAdmin } from './guard.ts';

type Context = { request: Request; env: { DB?: unknown; SESSION_SECRET?: string } };

const NOT_AVAILABLE = () => jsonNoStore({ error: 'The database is not available.' }, 503);
const NOT_FOUND = () => jsonNoStore({ error: 'Not found.' }, 404);

async function list({ request, env }: Context): Promise<Response> {
  const guard = await requireAdmin(request, env);
  if (guard instanceof Response) return guard;
  const db = dbOf(env);
  return db ? jsonNoStore({ consents: await adminConsents(db) }) : NOT_AVAILABLE();
}

async function change({ request, env }: Context): Promise<Response> {
  const guard = await requireAdmin(request, env, { changes: true });
  if (guard instanceof Response) return guard;
  const db = dbOf(env);
  if (!db) return NOT_AVAILABLE();
  const id = idOf(request);
  if (!validId(id)) return NOT_FOUND();
  const action = ((await readJson(request, 1_000)) as { action?: unknown } | undefined)?.action;
  if (action !== 'delete') return jsonNoStore({ error: 'Unknown action.' }, 400);
  return (await removeConsent(db, id)) ? jsonNoStore({ ok: true }) : NOT_FOUND();
}

export const consentsRoute = { onRequestGet: list };
export const consentRoute = { onRequestPost: change };
