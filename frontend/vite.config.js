import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
server: {
    proxy: {
      // Cuando tu React haga un fetch('/api/user'), Vite lo redirigirá a 7224
      '/api': {
        target: 'http://localhost:5038',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})