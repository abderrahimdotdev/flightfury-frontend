import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import svgr from "vite-plugin-svgr"
// https://vite.dev/config/
export default defineConfig({
  build:{
    // cssMinify:'esbuild',
    outDir:"dist"
  },
  plugins: [
    react(),
    tailwindcss(),
    svgr({
       include: "**/*.svg?react",
    })

  ],
  css:{
    preprocessorOptions:{
      scss:{
        style:'compressed',
      }
    }
  }
})
