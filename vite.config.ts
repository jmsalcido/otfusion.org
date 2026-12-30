import { minify } from 'terser'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    {
      // Vite alone retains every class in PostHog's AnalyticsExtensions object.
      name: 'tree-shake-posthog',
      apply: 'build',
      async renderChunk(code, chunk, options) {
        if (chunk.name !== 'posthog') return
        const result = await minify(code, {
          module: true,
          compress: { passes: 2 },
          mangle: false,
          sourceMap: Boolean(options.sourcemap),
        })
        if (result.code) return { code: result.code, map: result.map ?? null }
      },
    },
  ],
  // Keep React Fast Refresh in development and use the smaller renderer in builds.
  resolve: {
    alias: command === 'build' ? {
      'react-dom': 'preact/compat',
      'react/jsx-runtime': 'preact/jsx-runtime',
      react: '/src/lib/reactCompat.js',
    } : undefined,
  },
}))
