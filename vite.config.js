import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react-runtime', test: /node_modules\/(react|react-dom|scheduler)\//, priority: 20 },
            { name: 'motion-runtime', test: /node_modules\/(framer-motion|motion-dom|motion-utils)\//, priority: 10 },
            { name: 'icons', test: /node_modules\/lucide-react\// },
          ],
        },
      },
    },
  },
  plugins: [
    tailwindcss(),
    react(),
  ],
})
