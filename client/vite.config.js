import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Forward /api requests to the Flask dev server (port set in server/.flaskenv).
    proxy: {
      '/api': 'http://127.0.0.1:5001',
    },
  },
})
