import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {cpSync} from 'node:fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  
  return {
    base: '/portfolio-for-company/uzum/',
    build: {copyPublicDir: false},
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'uzum-assets',
        transformIndexHtml(html) {
          return html.replaceAll('__REVISION__', process.env.GITHUB_SHA || 'local');
        },
        writeBundle({dir}) {
          // Keep the original footage and the base portfolio's previews out of the build.
          if (!dir) return;
          cpSync('public', dir, {
            recursive: true,
            filter: file => !/^(uzum_video_profile.mp4|AI_generation_video.mp4|photo_black.jpg|art-director-.*|og-image.jpg)$/.test(path.basename(file)),
          });
        },
      },
    ],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify - file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
