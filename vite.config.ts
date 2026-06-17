import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'preload-critical-assets',
      transformIndexHtml: {
        order: 'post',
        handler(html, ctx) {
          if (!ctx.bundle) return html

          const preloadTags = Object.keys(ctx.bundle)
            .filter((file) => file.endsWith('.css'))
            .map((file) => `<link rel="preload" href="/${file}" as="style" crossorigin />`)
            .join('\n    ')

          return html.replace('</head>', `    ${preloadTags}\n  </head>`)
        },
      },
    },
  ],
  build: {
    target: 'es2020',
    cssMinify: true,
    modulePreload: { polyfill: false },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router-dom')) {
            return 'vendor'
          }
        },
      },
    },
  },
})
