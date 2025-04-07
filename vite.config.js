import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'
import path from "path";
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: {
      plugins: [tailwindcss()],
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      states: "/src/states",
      components: "/src/components",
      hooks: "/src/hooks",
      pages: "/src/pages",
      services: "/src/services",
      languages: "/src/languages",
      helpers: "/src/helpers",
      assets: "/src/assets",
    },
  },
});
