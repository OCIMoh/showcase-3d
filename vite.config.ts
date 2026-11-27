import { defineConfig, Plugin } from 'vite';

/**
 * Rewrites extensionless /live/<slug>/... directory routes to .../index.html
 * before Vite's SPA fallback rewrites them to the root index.html.
 */
function serveLiveBuildsPlugin(): Plugin {
  const rewriteLiveDirectory = (req: { url?: string }, _res: unknown, next: () => void) => {
    if (!req.url) return next();
    const [pathname, query] = req.url.split('?');
    if (!pathname.startsWith('/live/')) return next();

    const lastSegment = pathname.split('/').filter(Boolean).pop() ?? '';
    if (!lastSegment.includes('.')) {
      const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
      req.url = `${normalized}index.html${query ? `?${query}` : ''}`;
    }
    next();
  };

  return {
    name: 'serve-live-builds',
    configureServer(server) {
      server.middlewares.use(rewriteLiveDirectory);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewriteLiveDirectory);
    }
  };
}

export default defineConfig({
  plugins: [serveLiveBuildsPlugin()],
  server: {
    port: 4000,
    open: false
  },
  build: {
    target: 'esnext',
    outDir: 'dist',
    assetsInlineLimit: 4096
  }
});

