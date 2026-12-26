import { createHmac, randomBytes, randomInt } from 'node:crypto'
import { isIP } from 'node:net'
import { connectMongo } from './mongo.mjs'
import { authStore } from './auth-store.mjs'

const minute = 60_000
const sessionSeconds = 30 * 24 * 60 * 60
const opaqueToken = /^[A-Za-z0-9_-]{43}$/
const cookieName = 'pg_auth_session'
const unavailable = 'Authentication is temporarily unavailable. Please try again.'
const newToken = () => randomBytes(32).toString('base64url')
const hmac = (secret, value) => createHmac('sha256', secret).update(value).digest('hex')
const account = user => ({ fullName: user.fullName, phone: user.phone })
let storePromise

async function getStore(env) {
  storePromise ??= (async () => {
    const client = await connectMongo(env.MONGODB_URI)
    const store = authStore(client.db(env.MONGODB_DB || 'property_gallery'))
    await store.initialize()
    return store
  })().catch(error => { storePromise = undefined; throw error })
  return storePromise
}

export async function sendWhatsAppCode(env, phone, code) {
  const parameter = { type: 'text', text: code }
  const response = await fetch('https://graph.facebook.com/' + env.WHATSAPP_API_VERSION + '/' +
    env.WHATSAPP_PHONE_NUMBER_ID + '/messages', {
    method: 'POST',
    redirect: 'error',
    signal: AbortSignal.timeout(8000),
    headers: { Authorization: 'Bearer ' + env.WHATSAPP_ACCESS_TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: phone.slice(1),
      type: 'template',
      template: {
        name: env.WHATSAPP_TEMPLATE_NAME,
        language: { code: env.WHATSAPP_TEMPLATE_LANGUAGE || 'en_US' },
        components: [
          { type: 'body', parameters: [parameter] },
          { type: 'button', sub_type: 'url', index: '0', parameters: [parameter] },
        ],
      },
    }),
  })
  if (!response.ok || !(await response.json()).messages?.[0]?.id) throw new Error('WhatsApp delivery rejected')
}

function requestOriginAllowed(req, env) {
  const { origin, host, 'sec-fetch-site': fetchSite } = req.headers
  if (!origin || !host || (fetchSite && fetchSite !== 'same-origin')) return false
  const https = env.VERCEL_ENV === 'production' || env.VERCEL_ENV === 'preview' ||
    env.NODE_ENV === 'production' || req.socket?.encrypted
  return origin === (https ? 'https://' : 'http://') + host
}

function clientIp(req, env) {
  const forwarded = env.VERCEL && req.headers['x-vercel-forwarded-for']
  const ip = typeof forwarded === 'string' ? forwarded.trim() : req.socket?.remoteAddress
  return ip && isIP(ip) ? ip.replace(/^::ffff:(?=\d)/, '') : 'unknown'
}

function tokenHash(req, env) {
  const cookie = req.headers.cookie?.split(';').map(value => value.trim())
    .find(value => value.startsWith(cookieName + '='))?.slice(cookieName.length + 1)
  return opaqueToken.test(cookie ?? '') && env.SESSION_SECRET?.length >= 32
    ? hmac(env.SESSION_SECRET, cookie) : null
}

function setCookie(res, env, value, lifetime) {
  const secure = ['production', 'preview'].includes(env.VERCEL_ENV) || env.NODE_ENV === 'production'
  res.setHeader('Set-Cookie', cookieName + '=' + value + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' +
    lifetime + (secure ? '; Secure' : ''))
}

export function authHandler(action, { env = process.env, store = getStore, deliver = sendWhatsAppCode,
  clock = () => new Date() } = {}) {
  return async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store')
    const method = action === 'me' ? 'GET' : 'POST'
    const fail = (status, error, code) => res.status(status).json({ error, ...(code && { code }) })
    if (req.method !== method) {
      res.setHeader('Allow', method)
      return fail(405, 'Method not allowed.')
    }
    let body
    if (method === 'POST') {
      if (!requestOriginAllowed(req, env)) return fail(403, 'Request origin rejected.')
      if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
        return fail(415, 'Expected JSON.')
      }
      try {
        if (typeof req.body === 'string' && req.body.length > 4096) return fail(413, 'Request too large.')
        body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body
      } catch {
        return fail(400, 'Invalid JSON.')
      }
    }
    const previousSession = tokenHash(req, env)
    if (action === 'me' && !previousSession) return res.status(200).json({ account: null })
    if (action === 'logout' && !previousSession) {
      setCookie(res, env, '', 0)
      return res.status(200).json({ account: null })
    }
    const unavailableConfig = variables => {
      console.warn('[auth] Missing or invalid configuration', { action, variables })
      return fail(503, unavailable)
    }
    const required = {
      MONGODB_URI: Boolean(env.MONGODB_URI),
      SESSION_SECRET: env.SESSION_SECRET?.length >= 32,
      ...(['send', 'verify'].includes(action) && {
        OTP_HMAC_SECRET: env.OTP_HMAC_SECRET?.length >= 32,
      }),
    }
    const invalid = entries => Object.keys(entries).filter(key => !entries[key])
    const invalidAuthConfig = invalid(required)
    if (invalidAuthConfig.length) return unavailableConfig(invalidAuthConfig)

    const now = clock()
    let stage = 'database'
    try {
      if (action === 'send') {
        const { phone, mode } = body ?? {}
        const fullName = typeof body?.fullName === 'string' ? body.fullName.trim() : ''
        if (typeof phone !== 'string' || !/^\+91[6-9]\d{9}$/.test(phone) ||
            !['signup', 'signin'].includes(mode) ||
            (mode === 'signup' && (fullName.length > 100 || !/\p{L}/u.test(fullName)))) {
          return fail(400, 'Check your name and mobile number.')
        }
        const invalidWhatsAppConfig = invalid({
          WHATSAPP_ACCESS_TOKEN: Boolean(env.WHATSAPP_ACCESS_TOKEN?.trim()),
          WHATSAPP_PHONE_NUMBER_ID: /^\d+$/.test(env.WHATSAPP_PHONE_NUMBER_ID ?? ''),
          WHATSAPP_TEMPLATE_NAME: /^[a-z0-9_]+$/.test(env.WHATSAPP_TEMPLATE_NAME ?? ''),
          WHATSAPP_API_VERSION: /^v\d+\.\d+$/.test(env.WHATSAPP_API_VERSION ?? ''),
        })
        if (invalidWhatsAppConfig.length) return unavailableConfig(invalidWhatsAppConfig)
        const db = await store(env)
        const phoneKey = hmac(env.OTP_HMAC_SECRET, 'phone:' + phone)
        const ipKey = hmac(env.OTP_HMAC_SECRET, 'ip:' + clientIp(req, env))
        if (!await db.takeLimit('ip:' + ipKey, now, 60 * minute, 20) ||
            !await db.takeLimit('resend:' + phoneKey, now, minute, 1) ||
            !await db.takeLimit('phone:' + phoneKey, now, 60 * minute, 5)) {
          return fail(429, 'Too many code requests. Wait before trying again.')
        }
        const challengeId = newToken()
        const code = String(randomInt(1_000_000)).padStart(6, '0')
        stage = 'whatsapp-delivery'
        await deliver(env, phone, code)
        stage = 'database'
        const createdAt = clock()
        await db.replaceChallenge({ phone, challengeId, mode, ...(mode === 'signup' && { fullName }),
          otpHmac: hmac(env.OTP_HMAC_SECRET, challengeId + ':' + code), attempts: 0,
          expiresAt: new Date(+createdAt + 5 * minute), createdAt })
        return res.status(200).json({ challengeId, resendAfter: 60 })
      }

      if (action === 'verify') {
        const { challengeId, code } = body ?? {}
        if (typeof challengeId !== 'string' || !opaqueToken.test(challengeId) ||
            typeof code !== 'string' || !/^\d{6}$/.test(code)) return fail(400, 'Enter the six-digit WhatsApp code.')
        const db = await store(env)
        const verified = await db.consumeChallenge(challengeId, hmac(env.OTP_HMAC_SECRET, challengeId + ':' + code), clock())
        if (!verified) return fail(400, 'Code incorrect, expired or used. Check the code or request a new one.')
        const user = await db.authenticate(verified, now)
        if (!user) return fail(404, 'This number has no account yet. Choose Sign Up.', 'account_missing')
        const sessionToken = newToken()
        if (previousSession) await db.revokeSession(previousSession)
        await db.createSession({ userId: user._id, tokenHash: hmac(env.SESSION_SECRET, sessionToken),
          createdAt: now, expiresAt: new Date(+now + sessionSeconds * 1000) })
        setCookie(res, env, sessionToken, sessionSeconds)
        return res.status(200).json({ account: account(user) })
      }

      const db = await store(env)
      if (action === 'logout') {
        await db.revokeSession(previousSession)
        setCookie(res, env, '', 0)
        return res.status(200).json({ account: null })
      }
      const user = await db.sessionUser(previousSession, now)
      return res.status(200).json({ account: user ? account(user) : null })
    } catch {
      console.error('[auth] Request failed', { action, stage })
      return fail(503, unavailable)
    }
  }
}
