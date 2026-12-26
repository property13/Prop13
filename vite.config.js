import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import process from 'node:process'

// Vercel runs the API in production. Route local form requests to the same handler.
const localApi = {
  name: 'local-property-api',
  apply: 'serve',
  configureServer(server) {
    const env = loadEnv(server.config.mode, server.config.envDir, [
      'MONGODB_', 'PROPERTY_ACCESS_SECRET', 'OTP_HMAC_SECRET', 'SESSION_SECRET', 'WHATSAPP_',
    ])
    for (const [key, value] of Object.entries(env)) {
      if (value) process.env[key] ??= value
    }
    const routes = {
      '/api/property-enquiry': () => import('./api/property-enquiry.mjs'),
      '/api/auth/send-otp': () => import('./api/auth/send-otp.mjs'),
      '/api/auth/verify-otp': () => import('./api/auth/verify-otp.mjs'),
      '/api/auth/me': () => import('./api/auth/me.mjs'),
      '/api/auth/logout': () => import('./api/auth/logout.mjs'),
    }
    for (const [path, loadHandler] of Object.entries(routes)) {
      server.middlewares.use(path, async (req, res, next) => {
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
          const { default: handler } = await loadHandler()
          await handler(req, res)
        } catch (error) {
          next(error)
        }
      })
    }
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApi],
})
