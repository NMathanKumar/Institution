import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@constants': path.resolve(__dirname, './src/constants'),
      '@constants/*': path.resolve(__dirname, './src/constants/*'),
      '@components': path.resolve(__dirname, './src/components'),
      '@components/*': path.resolve(__dirname, './src/components/*'),
      '@common': path.resolve(__dirname, './src/components/common'),
      '@common/*': path.resolve(__dirname, './src/components/common/*'),
      '@context': path.resolve(__dirname, './src/context'),
      '@context/*': path.resolve(__dirname, './src/context/*'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@hooks/*': path.resolve(__dirname, './src/hooks/*'),
      '@styles': path.resolve(__dirname, './src/styles'),
      '@styles/*': path.resolve(__dirname, './src/styles/*'),
      '@assets': path.resolve(__dirname, './src/assets'),
      '@assets/*': path.resolve(__dirname, './src/assets/*'),
      '@services': path.resolve(__dirname, './src/services'),
      '@services/*': path.resolve(__dirname, './src/services/*'),
      '@routes': path.resolve(__dirname, './src/routes'),
      '@routes/*': path.resolve(__dirname, './src/routes/*'),
      '@pages': path.resolve(__dirname, './src/pages'),
      '@pages/*': path.resolve(__dirname, './src/pages/*'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@utils/*': path.resolve(__dirname, './src/utils/*'),
      '@layouts': path.resolve(__dirname, './src/layouts'),
      '@layouts/*': path.resolve(__dirname, './src/layouts/*'),
      '@types': path.resolve(__dirname, './src/types'),
      '@types/*': path.resolve(__dirname, './src/types/*'),
    },
  },
  server: {
    port: 5173,
    open: false,
    strictPort: true,
    middlewareMode: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
  },
});
