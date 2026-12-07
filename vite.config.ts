import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  // Relative asset URLs so the built site works on hosts that are not the domain root.
  base: './',
  plugins: [
    tailwindcss() 
  ],
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        info: "info.html",
        game: "game.html",
      },
    },
  },
});
