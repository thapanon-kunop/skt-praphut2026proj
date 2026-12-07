import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset URLs so the built site works on hosts that are not the domain root.
  base: './',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        info: 'info.html',
      },
    },
  },
})