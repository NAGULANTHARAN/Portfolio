import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false, // Automatically changes to the next available port if port 5173 is occupied
    host: true,
  },
  preview: {
    port: 4173,
    strictPort: false, // Automatically changes port if preview port is occupied
  },
})

