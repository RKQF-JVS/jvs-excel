import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    dedupe: ['@univerjs/core'],
  },
  server: {
    host: '0.0.0.0',
    port: 10013,
  }
})
