import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3002,
    // Never silently switch ports: localStorage (created leads, shortlist) is per-origin,
    // so a port bump would make persisted data "disappear". Fail loudly instead.
    strictPort: true,
    open: false,
    // /api, /auth, and /session all forward to the Python backend (backend/, uvicorn on
    // :8788), which holds the API key/IMAP/SMTP secrets server-side. If it isn't running,
    // the frontend falls back to regex extraction. All server-side "memory" (intake, auth,
    // session storage) lives in this one backend.
    proxy: { '/api': 'http://localhost:8090', '/auth': 'http://localhost:8090', '/session': 'http://localhost:8090' },
  },
})
