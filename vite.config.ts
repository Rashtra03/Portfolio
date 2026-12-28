import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  // Uses '/Portfolio/' only in GitHub Pages CI; uses '/' on Vercel and localhost
  base: process.env.GITHUB_PAGES === 'true' ? '/Portfolio/' : '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
