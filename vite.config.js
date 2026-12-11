import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base './' so the build works from any GitHub Pages address (project pages
// live under a subpath: https://<user>.github.io/<repo>/). All internal URLs
// in source must therefore be relative, never root-absolute.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
