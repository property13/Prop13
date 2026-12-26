import test from 'node:test'
import assert from 'node:assert/strict'
import { authHandler } from '../server/auth.mjs'

const phone = '+919000000000'
const fullName = 'Test Buyer'

function fixture() {
  const env = {
    NODE_ENV: 'production', MONGODB_URI: 'test', SESSION_SECRET: 'test-session'.repeat(4),
    OTP_HMAC_SECRET: 'test-otp'.repeat(5), WHATSAPP_ACCESS_TOKEN: 'test',
    WHATSAPP_PHONE_NUMBER_ID: '123', WHATSAPP_TEMPLATE_NAME: 'test_otp', WHATSAPP_API_VERSION: 'v26.0',
  }
  const users = new Map()
  const challenges = new Map()
  const sessions = new Map()
  const limits = new Map()
  const sent = []
  let time = 0
  let deliveryFails = false
  // Deterministic in-memory implementation of the store contract.
  const db = {
    async takeLimit(key, now, interval, maximum) {
      const previous = limits.get(key)
      const current = previous?.expires > +now ? previous : { count: 0, expires: +now + interval }
      if (current.count >= maximum) return false
      current.count++
      limits.set(key, current)
      return true
    },
    async replaceChallenge(record) { challenges.set(record.phone, record) },
    async consumeChallenge(id, hmac, now) {
      const current = [...challenges.values()].find(record => record.challengeId === id)
      if (!current || current.expiresAt <= now || current.attempts >= 5) return null
      if (current.otpHmac !== hmac) {
        current.attempts++
        return null
      }
      challenges.delete(current.phone)
      return current
    },
    async authenticate(record) {
      if (!users.has(record.phone) && record.mode === 'signup') {
        users.set(record.phone, { _id: record.phone, phone: record.phone, fullName: record.fullName })
      }
      return users.get(record.phone)
    },
    async createSession(record) { sessions.set(record.tokenHash, record) },
    async revokeSession(hash) { sessions.delete(hash) },
    async sessionUser(hash, now) {
      const session = sessions.get(hash)
      return session?.expiresAt > now ? users.get(session.userId) : null
    },
  }
  const handlers = Object.fromEntries(['send', 'verify', 'me', 'logout'].map(action => [action, authHandler(action, {
    store: async () => db, env, clock: () => new Date(time),
    deliver: async (_env, target, code) => {
      if (deliveryFails) throw new Error('Mock delivery failed')
      sent.push({ target, code })
    },
  })]))
  async function call(action, body, cookie, origin = 'https://gallery.test', ip = '192.0.2.1') {
    const headers = {}
    const res = { setHeader(key, value) { headers[key] = value }, status(code) { this.code = code; return this },
      json(data) { return { status: this.code, data, headers, cookie: headers['Set-Cookie']?.split(';')[0] } } }
    return handlers[action]({
      method: action === 'me' ? 'GET' : 'POST', body, socket: { remoteAddress: ip },
      headers: { cookie, origin, host: 'gallery.test', 'content-type': 'application/json' },
    }, res)
  }
  const request = (mode = 'signup', name = fullName) => call('send', { mode, phone, fullName: name })
  const verify = (delivery, code = sent.at(-1).code, cookie) =>
    call('verify', { challengeId: delivery.data.challengeId, code }, cookie)
  return { users, sent, call, request, verify, advance: minutes => { time += minutes * 60_000 },
    failDelivery: () => { deliveryFails = true } }
}

test('verified signup, duplicate signup, sign-in, rotation and logout', async () => {
  const f = fixture()
  const challenge = await f.request()
  assert.equal(challenge.status, 200)
  assert.deepEqual(Object.keys(challenge.data).sort(), ['challengeId', 'resendAfter'])
  assert.equal(f.users.size, 0)
  assert.match(f.sent[0].code, /^\d{6}$/)
  const verification = await f.verify(challenge)
  assert.deepEqual(verification.data.account, { fullName, phone })
  assert.match(verification.headers['Set-Cookie'], /HttpOnly; SameSite=Lax; Max-Age=2592000; Secure/)
  f.advance(1)
  const duplicate = await f.verify(await f.request('signup', 'Different Name'))
  assert.equal(duplicate.data.account.fullName, fullName)
  assert.equal(f.users.size, 1)
  f.advance(1)
  const login = await f.request('signin')
  const rotated = await f.verify(login, f.sent.at(-1).code, verification.cookie)
  assert.notEqual(rotated.cookie, verification.cookie)
  assert.equal((await f.call('me', null, verification.cookie)).data.account, null)
  assert.deepEqual((await f.call('me', null, rotated.cookie)).data.account, { fullName, phone })
  assert.equal((await f.call('logout', {}, rotated.cookie, 'https://other.test')).status, 403)
  const logout = await f.call('logout', {}, rotated.cookie)
  assert.match(logout.headers['Set-Cookie'], /Max-Age=0/)
  assert.equal((await f.call('me', null, rotated.cookie)).data.account, null)
  f.advance(30 * 24 * 60)
  assert.equal((await f.call('me', null, duplicate.cookie)).data.account, null)
})

test('unknown sign-in requires signup after phone verification', async () => {
  const f = fixture()
  const result = await f.verify(await f.request('signin'))
  assert.equal(result.status, 404)
  assert.equal(result.data.code, 'account_missing')
  assert.equal(f.users.size, 0)
})

test('invalid code attempts, expiry and concurrent replay', async () => {
  const f = fixture()
  const first = await f.request()
  const correct = f.sent.at(-1).code
  const wrong = correct === '000000' ? '000001' : '000000'
  for (let attempt = 0; attempt < 5; attempt++) assert.equal((await f.verify(first, wrong)).status, 400)
  assert.equal((await f.verify(first)).status, 400)
  f.advance(1)
  const second = await f.request()
  f.advance(5)
  assert.equal((await f.verify(second)).status, 400)
  const third = await f.request()
  const results = await Promise.all([f.verify(third), f.verify(third)])
  assert.deepEqual(results.map(result => result.status).sort(), [200, 400])
})

test('resend cooldown, replacement and provider failure', async () => {
  const f = fixture()
  const first = await f.request()
  const code = f.sent.at(-1).code
  assert.equal((await f.request()).status, 429)
  f.advance(1)
  const second = await f.request()
  assert.equal((await f.verify(first, code)).status, 400)
  f.advance(1)
  f.failDelivery()
  assert.equal((await f.request()).status, 503)
  assert.equal((await f.verify(second)).status, 200)
})

test('hourly limits apply by phone and IP', async () => {
  const f = fixture()
  for (let request = 0; request < 5; request++) {
    assert.equal((await f.request()).status, 200)
    f.advance(1)
  }
  assert.equal((await f.request()).status, 429)
  for (let request = 0; request < 14; request++) {
    assert.equal((await f.call('send', { mode: 'signin', phone: '+9180000000' + String(request).padStart(2, '0') })).status, 200)
  }
  assert.equal((await f.call('send', { mode: 'signin', phone: '+918000000099' })).status, 429)
})
