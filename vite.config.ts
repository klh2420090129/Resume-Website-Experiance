import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Copies the built `dist/index.html` to `dist/404.html` so GitHub Pages serves
 * the SPA bundle on direct visits and refreshes to nested BrowserRouter routes.
 */
function githubPagesSpaFallback(): Plugin {
  return {
    name: 'github-pages-spa-fallback',
    closeBundle() {
      const outDir = resolve(import.meta.dirname, 'dist')
      const indexHtml = resolve(outDir, 'index.html')
      const fallbackHtml = resolve(outDir, '404.html')
      if (existsSync(indexHtml)) {
        copyFileSync(indexHtml, fallbackHtml)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/Resume-Website-Experiance/',
  plugins: [react(), githubPagesSpaFallback()],
})
