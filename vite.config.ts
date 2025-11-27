import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

export default defineConfig({
  server: {
    host: false,       // only localhost
    port: 5173,        // your frontend port
    proxy: {
      // forward /api -> backend
      '/api': {
        target: 'http://localhost:8081',
        changeOrigin: true,
        secure: false,
        // optional: rewrite if backend expects no /api prefix
        // rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
