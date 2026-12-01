import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// `base: './'` makes asset URLs relative so the site works on GitHub Pages
// project sites (https://<user>.github.io/<repo>/) as well as at a domain root.
export default defineConfig({
  plugins: [vue()],
  base: './',
})
