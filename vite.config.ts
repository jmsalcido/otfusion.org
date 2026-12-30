import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // Keep React Fast Refresh in development and use the smaller renderer in builds.
  resolve: {
    alias: command === 'build' ? {
      'react-dom': 'preact/compat',
      'react/jsx-runtime': 'preact/jsx-runtime',
      react: '/src/lib/reactCompat.js',
    } : undefined,
  },
}))
