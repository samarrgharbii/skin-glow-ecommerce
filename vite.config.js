import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Désactiver l'overlay d'erreur
    hmr: {
      overlay: false
    }
  }
})