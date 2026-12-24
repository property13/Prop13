import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import process from 'node:process'

// Vercel runs the API in production. Route local form requests to the same handler.
const localEnquiry = {
  name: 'local-property-enquiry',
  apply: 'serve',
  configureServer(server) {
    const env = loadEnv(server.config.mode, server.config.envDir, ['MONGODB_', 'PROPERTY_ACCESS_SECRET'])
    for (const key of ['MONGODB_URI', 'MONGODB_DB', 'PROPERTY_ACCESS_SECRET']) {
      if (env[key]) process.env[key] ??= env[key]
    }
    server.middlewares.use('/api/property-enquiry', async (req, res, next) => {
      try {
        if (req.method === 'POST') {
          let body = ''
          req.setEncoding('utf8')
          for await (const chunk of req) {
            body += chunk
            if (body.length > 16384) {
              res.writeHead(413).end()
              return
            }
          }
          req.body = body
        }
        res.status = code => { res.statusCode = code; return res }
        res.json = data => {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(data))
        }
        const { default: handler } = await import('./api/property-enquiry.mjs')
        await handler(req, res)
      } catch (error) {
        next(error)
      }
    })
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localEnquiry],
})
