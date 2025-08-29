import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  build:{
    // cssMinify:'esbuild',
    outDir:"dist"
  },
  plugins: [
    // tailwindcss(),
    react(),
  ],
  css:{
    preprocessorOptions:{
      scss:{
        style:'compressed',
      }
    }
  }
})
