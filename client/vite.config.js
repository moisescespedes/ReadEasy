import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Forward /api requests to the Flask dev server (flask run defaults to :5000).
    proxy: {
      '/api': 'http://127.0.0.1:5000',
    },
  },
})
