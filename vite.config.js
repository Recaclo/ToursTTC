import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Ruta relativa: funciona en GitHub Pages (/ToursTTC/) y en un dominio propio
  base: "./",
  plugins: [react()],
})

