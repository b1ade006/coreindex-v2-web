import path from 'path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  return {
    server: {
      port: 3000,
      host: '0.0.0.0'
    },
    plugins: [react()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.')
      }
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom'],
            'lucide': ['lucide-react'],
            'cms': [
              './components/cms-dashboard/CmsDashboard',
              './components/cms-add-provider/CmsAddProvider',
              './components/cms-add-customer/CmsAddCustomer',
              './components/cms-advertisers/CmsAdvertisers',
              './components/cms-settings/CmsSettings',
              './components/cms-taxonomy/CmsTaxonomy',
              './components/cms-reviews/CmsReviews'
            ]
          }
        }
      },
      chunkSizeWarningLimit: 600
    }
  }
})
