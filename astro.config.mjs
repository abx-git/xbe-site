// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.x-be.de',

  vite: {
    plugins: [
      tailwindcss(),
      {
        name: 'spa-directory-index',
        configureServer(server) {
          server.middlewares.use((req, _res, next) => {
            if (req.url === '/room-studio' || req.url === '/room-studio/') {
              req.url = '/room-studio/index.html';
            }
            if (req.url === '/vault' || req.url === '/vault/') {
              req.url = '/vault/index.html';
            }
            if (req.url === '/legacy-migration' || req.url === '/legacy-migration/') {
              req.url = '/legacy-migration/index.html';
            }
            next();
          });
        },
      },
    ],
  },

  integrations: [sitemap()]
});