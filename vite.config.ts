import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' keeps all asset URLs relative so the static build can be served
// from a domain root OR a subfolder (cPanel, GitHub Pages, etc.) without changes.
export default defineConfig({
  base: './',
  plugins: [react()],
})
