import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Served from GitHub Pages at /spur-whatsapp-connect-redesign/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? '/spur-whatsapp-connect-redesign/' : '/',
}))
