import { cloudflare } from '@cloudflare/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  // Enable the Cloudflare Workers plugin only for Cloudflare builds so standard
  // Vite builds continue emitting to dist/ for Docker/Kubernetes and static hosts.
  plugins: [
    react(),
    ...(mode === 'cloudflare' || process.env.CLOUDFLARE === '1' ? [cloudflare()] : []),
  ],
}))
