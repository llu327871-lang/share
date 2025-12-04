import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],

  // ---- Recommended production settings ----
  base: '/',                    // change to '/subfolder/' if deploying to subfolder
  build: {
    outDir: 'dist',
    sourcemap: false,           // set true only if you need debugging in prod
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vue']
        }
      }
    }
  },

  // ---- Server settings (dev only) ----
  server: {
    host: '0.0.0.0',   // needed for Docker dev container
    port: 5173,
    strictPort: true,
    watch: {
      usePolling: true   // sometimes needed in Docker/WSL
    }
  },

  // ---- Optional: if you use Tailwind, PostCSS, etc. ----
  css: {
    devSourcemap: true
  }
})