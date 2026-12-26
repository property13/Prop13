import { MongoClient } from 'mongodb'

const connections = new Map()

export function connectMongo(uri) {
  if (!connections.has(uri)) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000, maxPoolSize: 5 })
    connections.set(uri, client.connect().catch(async error => {
      connections.delete(uri)
      await client.close()
      throw error
    }))
  }
  return connections.get(uri)
}
