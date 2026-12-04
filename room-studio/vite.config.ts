import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "worker-src 'self' blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

export default defineConfig({
  base: '/room-studio/',
  plugins: [
    react(),
    {
      name: 'room-studio-csp-prod',
      transformIndexHtml(html, ctx) {
        if (ctx.server) return html;
        const tag = `<meta http-equiv="Content-Security-Policy" content="${CSP}" />`;
        return html.replace('</head>', `    ${tag}\n  </head>`);
      },
    },
  ],
  build: {
    outDir: '../public/room-studio',
    emptyOutDir: true,
  },
});