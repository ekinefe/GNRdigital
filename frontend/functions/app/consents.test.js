// @vitest-environment node
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { createTestD1 } from '../_test/testD1.js'
import { adminEnv, loginBody, makeMessage } from '../_test/factories.js'
import { adminConsents, CONSENT_SECONDS, recordConsent } from '../domain/consents/actions.ts'
import { MAIL_CONSENT } from '../../src/shared/config/mailConsent.js'
import worker from '../worker.ts'

const ORIGIN = 'https://site.test'
let db, env
beforeEach(async () => { db = createTestD1(); env = await adminEnv(db) })
afterEach(() => { db.close(); vi.restoreAllMocks() })

const call = (path, { method = 'POST', body, origin = ORIGIN, cookie } = {}) =>
  worker.fetch(new Request(`${ORIGIN}${path}`, {
    method,
    headers: { ...(origin ? { Origin: origin } : {}), ...(cookie ? { Cookie: cookie } : {}), 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  }), env)
const signIn = async () => (await call('/api/admin/login', { body: loginBody() })).headers.get('Set-Cookie').split(';')[0]
const list = async () => (await (await call('/api/admin/consents', { method: 'GET', cookie: await signIn() })).json()).consents
const messages = async () => (await db.prepare('SELECT COUNT(*) AS n FROM contact_messages').first()).n

describe('the "you may email me" box', () => {
  it('lists only the people who agreed to the exact words', async () => {
    await call('/api/contact', { body: makeMessage({ email: 'no@example.com' }) })
    await call('/api/contact', { body: makeMessage({ email: 'odd@example.com', later: true }) })
    await call('/api/contact', { body: makeMessage({ email: 'yes@example.com', later: MAIL_CONSENT }) })
    expect(await list()).toEqual([expect.objectContaining({ name: 'Ada', email: 'yes@example.com', wording: MAIL_CONSENT })])
    expect(await messages()).toBe(3)
  })
  it('stores nothing for a bot, a bad form or a limited client', async () => {
    await call('/api/contact', { body: makeMessage({ later: MAIL_CONSENT, website: 'http://spam.test' }) })
    await call('/api/contact', { body: makeMessage({ later: MAIL_CONSENT, email: 'nope' }) })
    for (let i = 0; i < 3; i++) await call('/api/contact', { body: makeMessage() })
    expect((await call('/api/contact', { body: makeMessage({ later: MAIL_CONSENT }) })).status).toBe(429)
    expect(await list()).toEqual([])
  })
  it('keeps the message when the consent cannot be stored (table not migrated yet), and logs no address', async () => {
    await db.prepare('DROP TABLE mail_consents').run()
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect((await call('/api/contact', { body: makeMessage({ later: MAIL_CONSENT }) })).status).toBe(201)
    expect(await messages()).toBe(1)
    expect(log).toHaveBeenCalled()
    expect(JSON.stringify(log.mock.calls)).not.toContain('ada@example.com')
  })
  it('renews an address instead of listing it twice, and drops it after 12 months', async () => {
    const start = Date.UTC(2027, 0, 1)
    await recordConsent(db, { name: 'Ada', email: 'ada@example.com' }, 'old words', start)
    await recordConsent(db, { name: 'Ada L', email: 'ADA@example.com' }, 'new words', start + 1000)
    expect(await adminConsents(db, start + 2000)).toEqual([expect.objectContaining({ name: 'Ada L', wording: 'new words' })])
    expect(await adminConsents(db, start + 1000 + CONSENT_SECONDS * 1000)).toEqual([])
    expect((await db.prepare('SELECT COUNT(*) AS n FROM mail_consents').first()).n).toBe(0)
  })
})

describe('admin mailing list', () => {
  it('needs a session, and the same origin to change', async () => {
    expect((await call('/api/admin/consents', { method: 'GET' })).status).toBe(401)
    expect((await call('/api/admin/consents/1', { body: { action: 'delete' } })).status).toBe(401)
    expect((await call('/api/admin/consents/1', { body: { action: 'delete' }, cookie: await signIn(), origin: 'https://evil.test' })).status).toBe(403)
  })
  it('removes one person, and refuses anything else', async () => {
    await recordConsent(db, { name: 'Ada', email: 'ada@example.com' }, MAIL_CONSENT)
    const cookie = await signIn()
    expect((await call('/api/admin/consents/1', { cookie, body: { action: 'read' } })).status).toBe(400)
    expect((await call('/api/admin/consents/9', { cookie, body: { action: 'delete' } })).status).toBe(404)
    expect((await call('/api/admin/consents/1', { cookie, body: { action: 'delete' } })).status).toBe(200)
    expect(await list()).toEqual([])
  })
})
