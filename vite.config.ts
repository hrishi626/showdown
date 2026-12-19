import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the repo at /showdown/. Keep in sync with the repo name.
export default defineConfig({
  base: '/showdown/',
  plugins: [react()],
  test: { environment: 'node' },
})
