import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path';


// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // For local dev & Render production
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',   // backend dev server
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      }
    }
  },

  build: {
    outDir: 'dist',
  },

  // Important for Render static site:
  base: '/',   // ensures correct paths after deployment

  //
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'), // Resolve @ to the 'src' directory
    },
  },
})
