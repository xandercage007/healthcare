import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css:{
    postcss:{
      plugins:[tailwindcss()]
    }
  },
  resolve: {
    alias: {
      "states": "/src/states",
      "components": "/src/components",
      "hooks": "/src/hooks",
      "pages": "/src/pages",
      "services": "/src/services",
      "languages": "/src/languages",
      "helpers": "/src/helpers",
      "assets": "/src/assets",
    },
  },
})
