import { defineConfig } from 'vite'
import { join } from 'node:path'

export default defineConfig({
  base: '/',
  resolve: {
    alias: {
      '@': join(import.meta.dirname, 'src'),
    }
  },
})
