import { defineConfig, loadEnv, Plugin } from 'vite';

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

/**
 * Dev-only middleware that serves POST /api/contact via api/contact.mjs
 * using variables from .env.local so `npm run dev` works without `vercel dev`.
 */
function devContactApiPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'dev-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
        if (proc?.env) {
          for (const [k, v] of Object.entries(env)) {
            if (proc.env[k] === undefined) proc.env[k] = v;
          }
        }

        const chunks: Uint8Array[] = [];
        for await (const chunk of req as AsyncIterable<Uint8Array>) {
          chunks.push(chunk);
        }
        const rawBody = chunks.length
          ? new TextDecoder().decode(
              chunks.reduce((acc, c) => {
                const merged = new Uint8Array(acc.length + c.length);
                merged.set(acc);
                merged.set(c, acc.length);
                return merged;
              }, new Uint8Array(0))
            )
          : '';

        const vercelReq = Object.assign(req, { body: rawBody });
        const vercelRes = {
          setHeader: (name: string, val: string) => res.setHeader(name, val),
          status: (code: number) => {
            res.statusCode = code;
            return vercelRes;
          },
          json: (data: unknown) => {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(data));
            return vercelRes;
          }
        };

        try {
          const rootUrl = `file:///${server.config.root.replace(/\\/g, '/').replace(/\/?$/, '/')}`;
          const contactModuleUrl = new URL('api/contact.mjs', rootUrl).href;
          const mod = await import(/* @vite-ignore */ contactModuleUrl);
          await mod.default(vercelReq, vercelRes);
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ ok: false, error: err instanceof Error ? err.message : 'Server error' }));
        }
      });
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [serveLiveBuildsPlugin(), devContactApiPlugin(env)],
    server: {
      port: 4000,
      open: false
    },
    build: {
      target: 'esnext',
      outDir: 'dist',
      assetsInlineLimit: 4096
    }
  };
});

