import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'
import svgSfc from 'vite-plugin-svg-sfc'

// https://vite.dev/config/
export default defineConfig({
  base: '/planets-fact-site/',
  plugins: [
    vue({ features: { vapor: true } }),
    vueDevTools(),
    tailwindcss(),
    svgSfc({
      mark: 'component',
      responsive: false,
      svgo: {
        plugins: ['preset-default', 'removeDimensions'],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
