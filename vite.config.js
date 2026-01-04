import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // Set base path if deploying to subfolder, '/' for root
  base: '/',

  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'), // allows import like '@/components/Footer'
    },
  },

  build: {
    outDir: 'dist',       // output folder
    assetsDir: 'assets',  // where assets are placed
    sourcemap: false,
    emptyOutDir: true,    // clean dist before build
    minify: 'esbuild',    // fast minification
    rollupOptions: {
      output: {
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },
  },

  // Optional: preview settings for testing build locally
  preview: {
    port: 4173,
    strictPort: true,
  },
});
