export function authStore(db) {
  const users = db.collection('users')
  const challenges = db.collection('otp_verifications')
  const sessions = db.collection('sessions')
  const limits = db.collection('auth_rate_limits')
  const legacy = db.collection('authAccounts')

  return {
    initialize: () => Promise.all([
      users.createIndex({ phone: 1 }, { unique: true }),
      challenges.createIndex({ phone: 1 }, { unique: true }),
      challenges.createIndex({ challengeId: 1 }, { unique: true }),
      sessions.createIndex({ tokenHash: 1 }, { unique: true }),
      ...[challenges, sessions, limits].map(collection =>
        collection.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 })),
    ]),
    async takeLimit(key, now, interval, maximum) {
      const activeWindow = { $gt: [{ $ifNull: ['$expiresAt', new Date(0)] }, now] }
      const filter = {
        _id: key,
        $or: [{ expiresAt: { $lte: now } }, { count: { $lt: maximum } }],
      }
      const update = [{ $set: {
        count: { $cond: [activeWindow, { $add: ['$count', 1] }, 1] },
        expiresAt: { $cond: [activeWindow, '$expiresAt', new Date(+now + interval)] },
      } }]
      try {
        await limits.updateOne(filter, update, { upsert: true })
        return true
      } catch (error) {
        if (error.code !== 11000) throw error
        // The same key may have been created by a concurrent request.
        return (await limits.updateOne(filter, update)).modifiedCount === 1
      }
    },
    replaceChallenge: record => challenges.replaceOne({ phone: record.phone }, record, { upsert: true }),
    async consumeChallenge(challengeId, otpHmac, now) {
      const active = { challengeId, expiresAt: { $gt: now }, attempts: { $lt: 5 } }
      const verified = await challenges.findOneAndDelete({ ...active, otpHmac })
      if (!verified) await challenges.updateOne(active, { $inc: { attempts: 1 } })
      return verified
    },
    async authenticate(challenge, now) {
      const { phone, mode, fullName } = challenge
      const filter = { phone }
      const update = { $set: { phoneVerified: true, lastLogin: now, updatedAt: now } }
      const options = { returnDocument: 'after' }
      const existing = await users.findOneAndUpdate(filter, update, options)
      if (existing) return existing
      const previous = await legacy.findOne({ _id: phone })
      if (mode === 'signin' && !previous) return null
      update.$setOnInsert = { phone, fullName: previous?.name ?? fullName, createdAt: previous?.createdAt ?? now }
      try {
        return await users.findOneAndUpdate(filter, update, { ...options, upsert: true })
      } catch (error) {
        if (error.code !== 11000) throw error
        return users.findOneAndUpdate(filter, { $set: update.$set }, options)
      }
    },
    createSession: record => sessions.insertOne(record),
    revokeSession: tokenHash => sessions.deleteOne({ tokenHash }),
    async sessionUser(tokenHash, now) {
      const session = await sessions.findOne({ tokenHash, expiresAt: { $gt: now } })
      return session ? users.findOne({ _id: session.userId, phoneVerified: true }) : null
    },
  }
}
