import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// './' makes asset paths relative, so the site works at
// https://USERNAME.github.io/ANY-REPO-NAME/ without editing this file.
export default defineConfig({
  plugins: [react()],
  base: './',
})
