import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { MongoClient } from 'mongodb';

const COOKIE = 'pg_property_access';
const ACCESS_SECONDS = 7 * 24 * 60 * 60;
let connection;

function connect(uri) {
  connection ??= new MongoClient(uri, { serverSelectionTimeoutMS: 5000 }).connect().catch((error) => {
    connection = undefined;
    throw error;
  });
  return connection;
}

function signature(value, secret) {
  return createHmac('sha256', secret).update(value).digest('base64url');
}

function hasAccess(cookies, secret) {
  const cookie = cookies?.split(';').map((item) => item.trim()).find((item) => item.startsWith(COOKIE + '='));
  const value = cookie?.slice(COOKIE.length + 1);
  if (!value || !/^\d{10}\.[A-Za-z0-9_-]{22}\.[A-Za-z0-9_-]{43}$/.test(value)) return false;
  const [expires, nonce, supplied] = value.split('.');
  if (Number(expires) <= Math.floor(Date.now() / 1000)) return false;
  return timingSafeEqual(Buffer.from(supplied), Buffer.from(signature(expires + '.' + nonce, secret)));
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const { MONGODB_URI, MONGODB_DB = 'property_gallery', PROPERTY_ACCESS_SECRET } = process.env;
  if (!MONGODB_URI || !PROPERTY_ACCESS_SECRET || PROPERTY_ACCESS_SECRET.length < 32) {
    return res.status(503).json({ error: 'Enquiry service unavailable' });
  }
  if (req.method === 'GET') {
    return res.status(200).json({ granted: hasAccess(req.headers.cookie, PROPERTY_ACCESS_SECRET) });
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (req.headers['sec-fetch-site'] === 'cross-site') {
    return res.status(403).json({ error: 'Cross-site request rejected' });
  }
  if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return res.status(415).json({ error: 'Expected JSON' });
  }
  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  if (typeof body?.phone !== 'string' || !/^[6-9]\d{9}$/.test(body.phone) || body.consent !== true) {
    return res.status(400).json({ error: 'Valid Indian mobile number and consent required' });
  }

  const phone = '+91' + body.phone;
  const now = new Date();
  try {
    const client = await connect(MONGODB_URI);
    await client.db(MONGODB_DB).collection('propertyEnquiries').updateOne(
      { _id: phone },
      { $setOnInsert: { phone, createdAt: now }, $set: { consent: true, source: 'property-gallery', updatedAt: now } },
      { upsert: true },
    );
    const payload = Math.floor(now.getTime() / 1000 + ACCESS_SECONDS) + '.' + randomBytes(16).toString('base64url');
    const secure = ['production', 'preview'].includes(process.env.VERCEL_ENV) ? '; Secure' : '';
    res.setHeader('Set-Cookie', `${COOKIE}=${payload}.${signature(payload, PROPERTY_ACCESS_SECRET)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${ACCESS_SECONDS}${secure}`);
    return res.status(200).json({ granted: true });
  } catch (error) {
  console.error('Property enquiry database write failed:', {
  name: error?.name,
  code: error?.code,
  codeName: error?.codeName,
});
    return res.status(503).json({ error: 'Enquiry service unavailable' });
  }
}
