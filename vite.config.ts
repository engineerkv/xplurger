/// <reference types="vitest" />

import type { PluginOption, UserConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'fs'
import { resolve } from 'path'

const copyServiceWorkerPlugin: PluginOption = {
  name: 'copy-service-worker',
  closeBundle() {
    copyFileSync(resolve(__dirname, 'public/sw.js'), resolve(__dirname, 'dist/sw.js'))
  },
}

const config: UserConfig = {
  plugins: [react(), copyServiceWorkerPlugin],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          redux: ['@reduxjs/toolkit', 'react-redux', 'redux-persist'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
}

;(config as any).test = {
  globals: true,
  environment: 'jsdom',
  coverage: {
    reporter: ['text', 'html'],
    include: ['src/**/*.{ts,tsx}'],
    exclude: ['src/__tests__/**', 'src/main.tsx'],
  },
} as any

export default config
