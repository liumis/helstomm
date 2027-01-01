import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'sleptuves-trailing-slash',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const raw = req.url || '';
            const [pathOnly, query] = raw.split('?');
            const url = pathOnly || '';
            if (url === '/sleptuves') {
              res.statusCode = 302;
              res.setHeader('Location', '/sleptuves/');
              res.end();
              return;
            }
            if (url === '/sleptuves/uzklausa') {
              res.statusCode = 302;
              res.setHeader('Location', '/sleptuves/uzklausa/');
              res.end();
              return;
            }
            if (url === '/sleptuves/' || url === '/sleptuves/uzklausa/' || /^\/sleptuves\/gidas\/[^/]+\/?$/.test(url)) {
              const indexPath = url.endsWith('/') ? `${url}index.html` : `${url}/index.html`;
              req.url = query ? `${indexPath}?${query}` : indexPath;
            }
            next();
          });
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 8004,
      host: '0.0.0.0',
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:1337',
          changeOrigin: true,
        },
        '/uploads': {
          target: 'http://127.0.0.1:1337',
          changeOrigin: true,
        },
      },
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : { ignored: ['**/cms/**'] },
    },
  };
});
