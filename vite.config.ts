import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Project Pages URL: https://dev-team-hub.github.io/digital-magazine/
  base: '/digital-magazine/',
  plugins: [react(), tailwindcss()],
})

