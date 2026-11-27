#!/usr/bin/env node
/**
 * Sync & migrate local project builds into `public/live/<slug>/` for self-hosting.
 *
 * Usage:
 *   node scripts/sync-live-builds.mjs                # Build & sync all projects
 *   node scripts/sync-live-builds.mjs amc-journey    # Build & sync specific slug(s)
 *   node scripts/sync-live-builds.mjs --dry-run      # Inspect stacks without building
 *   node scripts/sync-live-builds.mjs --install      # Run `npm install` if node_modules missing
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_LIVE_DIR = path.join(ROOT_DIR, 'public', 'live');
const MANIFEST_PATH = path.join(ROOT_DIR, 'src', 'data', 'liveBuilds.json');

const PROJECT_SOURCES = {
  'touche-keyboard': 'D:\\projects\\touche',
  'lumina-coffee': 'D:\\projects\\New folder (2)\\lumina',
  'amc-journey': 'D:\\projects\\amc-journey',
  'koi-fish-3d': 'D:\\projects\\koi-create-daily',
  'universal-college': 'D:\\projects\\universal_university\\next_app',
  'jimmy-oye': 'D:\\projects\\jimmy-oye',
  'wraith': 'D:\\projects\\New folder (2)\\camp',
  'amit-tandon': 'D:\\projects\\amit-tandon\\amit-tandon',
  'adieu-perfume': 'D:\\projects\\New folder (2)\\joxy'
};

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const autoInstall = args.includes('--install');
const requestedSlugs = args.filter((a) => !a.startsWith('--'));

function readJsonSafe(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return null;
  }
}

function detectStack(projectDir) {
  const pkg = readJsonSafe(path.join(projectDir, 'package.json'));
  const deps = { ...(pkg?.dependencies || {}), ...(pkg?.devDependencies || {}) };

  if (deps.vite) return { type: 'vite', pkg };
  if (deps.next) return { type: 'next', pkg };
  if (fs.existsSync(path.join(projectDir, 'index.html'))) return { type: 'static', pkg };
  return { type: 'unknown', pkg };
}

function findNextConfig(projectDir) {
  for (const name of ['next.config.ts', 'next.config.mjs', 'next.config.js']) {
    const full = path.join(projectDir, name);
    if (fs.existsSync(full)) {
      return { path: full, content: fs.readFileSync(full, 'utf8') };
    }
  }
  return null;
}

function walkFiles(dir, exts, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, exts, out);
    } else if (exts.has(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Rewrites hardcoded root-relative asset paths (e.g. "/images/...", "/animations/...")
 * in exported HTML/JS/CSS to "/live/<slug>/...", and injects a loading curtain
 * into index.html so the page is revealed only once assets finish loading.
 */
function postProcessLiveBuild(destDir, slug) {
  const skipEntries = new Set(['_next', 'index.html', '404.html', '404', 'index.txt', 'live']);
  const topEntries = fs.readdirSync(destDir).filter((name) => !skipEntries.has(name));

  if (topEntries.length > 0) {
    const alternation = topEntries.map(escapeRegExp).join('|');
    // Match "/", '/, or (/ followed by a top-level entry name and then /, ", ', ), or ?
    const assetPathRegex = new RegExp(
      `(["'\`(])\\/(${alternation})(?=[\\/"'\`)?])`,
      'g'
    );

    const files = walkFiles(destDir, new Set(['.html', '.js', '.css']));
    for (const file of files) {
      const original = fs.readFileSync(file, 'utf8');
      const updated = original.replace(assetPathRegex, (match, quote, entry, offset, str) => {
        // Avoid double-prefixing if already inside /live/<slug>/
        const prefixCheck = str.slice(Math.max(0, offset - 32), offset + 1);
        if (prefixCheck.includes(`/live/${slug}`)) {
          return match;
        }
        return `${quote}/live/${slug}/${entry}`;
      });
      if (updated !== original) {
        fs.writeFileSync(file, updated, 'utf8');
      }
    }
  }

  // Inject lightweight loading curtain into index.html
  const indexHtmlPath = path.join(destDir, 'index.html');
  if (fs.existsSync(indexHtmlPath)) {
    let html = fs.readFileSync(indexHtmlPath, 'utf8');
    if (!html.includes('id="sc3d-live-loader"')) {
      const label = slug.replace(/-/g, ' ').toUpperCase();
      const loaderSnippet = `
<div id="sc3d-live-loader" style="position:fixed;inset:0;z-index:2147483647;background:#08080a;color:#f5f5f0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;transition:opacity 0.45s cubic-bezier(0.22,1,0.36,1),visibility 0.45s;">
  <div style="font-size:11px;letter-spacing:0.24em;opacity:0.6;">SHOWCASE3D // LIVE BUILD</div>
  <div style="font-size:15px;letter-spacing:0.14em;font-weight:500;">${label}</div>
  <div style="width:160px;height:1px;background:rgba(245,245,240,0.16);overflow:hidden;position:relative;">
    <div id="sc3d-live-bar" style="position:absolute;inset:0;background:#f5f5f0;transform-origin:left;transform:scaleX(0.18);transition:transform 0.35s ease-out;"></div>
  </div>
  <div style="font-size:10px;letter-spacing:0.2em;opacity:0.45;">LOADING ASSETS...</div>
</div>
<script>
(function(){
  var el = document.getElementById('sc3d-live-loader');
  var bar = document.getElementById('sc3d-live-bar');
  if (!el) return;
  var done = false;
  var p = 0.2;
  var iv = setInterval(function(){
    if (done) return;
    p = Math.min(0.88, p + 0.08);
    if (bar) bar.style.transform = 'scaleX(' + p + ')';
  }, 180);
  function dismiss() {
    if (done) return;
    done = true;
    clearInterval(iv);
    if (bar) bar.style.transform = 'scaleX(1)';
    setTimeout(function(){
      el.style.opacity = '0';
      el.style.visibility = 'hidden';
      setTimeout(function(){ if (el && el.parentNode) el.parentNode.removeChild(el); }, 480);
    }, 120);
  }
  if (document.readyState === 'complete') {
    dismiss();
  } else {
    window.addEventListener('load', dismiss, { once: true });
    setTimeout(dismiss, 12000);
  }
})();
</script>`;
      html = html.replace(/<body([^>]*)>/i, `<body$1>${loaderSnippet}`);
      fs.writeFileSync(indexHtmlPath, html, 'utf8');
    }
  }
}

function copyDirectory(srcDir, destDir) {
  fs.rmSync(destDir, { recursive: true, force: true });
  fs.mkdirSync(destDir, { recursive: true });
  fs.cpSync(srcDir, destDir, {
    recursive: true,
    force: true,
    filter: (src) => {
      const base = path.basename(src);
      return base !== 'node_modules' && base !== '.git';
    }
  });
}

function runInProject(cmd, cwd) {
  execSync(cmd, { cwd, stdio: 'inherit', shell: true });
}

function updateManifest() {
  const readySlugs = Object.keys(PROJECT_SOURCES).filter((slug) =>
    fs.existsSync(path.join(PUBLIC_LIVE_DIR, slug, 'index.html'))
  );
  fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(readySlugs, null, 2)}\n`, 'utf8');
  return readySlugs;
}

function main() {
  const targets = requestedSlugs.length > 0
    ? requestedSlugs
    : Object.keys(PROJECT_SOURCES);

  const results = [];

  for (const slug of targets) {
    const srcDir = PROJECT_SOURCES[slug];
    if (!srcDir) {
      results.push({ slug, status: 'failed', reason: 'Unknown slug (not in PROJECT_SOURCES)' });
      continue;
    }

    if (!fs.existsSync(srcDir)) {
      results.push({ slug, status: 'failed', reason: `Directory not found: ${srcDir}` });
      continue;
    }

    const { type, pkg } = detectStack(srcDir);
    const destDir = path.join(PUBLIC_LIVE_DIR, slug);
    const baseSubpath = `/live/${slug}/`;

    console.log(`\n=== [${slug}] (${type}) -> ${srcDir} ===`);

    if (dryRun) {
      results.push({ slug, status: 'dry-run', reason: `Detected ${type}` });
      continue;
    }

    try {
      if ((type === 'vite' || type === 'next') && !fs.existsSync(path.join(srcDir, 'node_modules'))) {
        if (autoInstall) {
          console.log(`Installing dependencies in ${srcDir}...`);
          runInProject('npm install', srcDir);
        } else {
          results.push({
            slug,
            status: 'skipped',
            reason: 'Missing node_modules (re-run with --install or run npm install in source)'
          });
          continue;
        }
      }

      if (type === 'vite') {
        runInProject(`npx vite build --base=${baseSubpath}`, srcDir);
        const distDir = path.join(srcDir, 'dist');
        if (!fs.existsSync(path.join(distDir, 'index.html'))) {
          results.push({ slug, status: 'failed', reason: 'Vite build did not produce dist/index.html' });
          continue;
        }
        copyDirectory(distDir, destDir);
        postProcessLiveBuild(destDir, slug);
        results.push({ slug, status: 'synced', reason: `Built Vite with base=${baseSubpath}` });
      } else if (type === 'next') {
        const nextCfg = findNextConfig(srcDir);
        const hasExport = nextCfg?.content.includes("output: 'export'") || nextCfg?.content.includes('output: "export"');
        const hasBasePath = nextCfg?.content.includes(`/live/${slug}`);

        if (!hasExport || !hasBasePath) {
          results.push({
            slug,
            status: 'needs-config',
            reason: `Next.js requires output: 'export' and basePath: '/live/${slug}' in ${nextCfg ? path.basename(nextCfg.path) : 'next.config.*'}`
          });
          continue;
        }

        runInProject('npm run build', srcDir);
        const outDir = path.join(srcDir, 'out');
        if (!fs.existsSync(path.join(outDir, 'index.html'))) {
          results.push({ slug, status: 'failed', reason: 'Next.js build did not produce out/index.html' });
          continue;
        }
        copyDirectory(outDir, destDir);
        postProcessLiveBuild(destDir, slug);
        results.push({ slug, status: 'synced', reason: `Built Next.js static export with basePath=/live/${slug}` });
      } else if (type === 'static') {
        copyDirectory(srcDir, destDir);
        postProcessLiveBuild(destDir, slug);
        results.push({ slug, status: 'synced', reason: 'Copied static HTML directory' });
      } else {
        const hasBuild = Boolean(pkg?.scripts?.build);
        results.push({
          slug,
          status: 'skipped',
          reason: hasBuild
            ? 'Custom stack (not Vite/Next/static); build manually into public/live/' + slug
            : 'Unknown project structure'
        });
      }
    } catch (err) {
      results.push({ slug, status: 'failed', reason: err instanceof Error ? err.message : String(err) });
    }
  }

  const readySlugs = dryRun ? [] : updateManifest();

  console.log('\n================ MIGRATION SUMMARY ================');
  for (const r of results) {
    console.log(`- ${r.slug}: [${r.status.toUpperCase()}] ${r.reason}`);
  }
  if (!dryRun) {
    console.log(`\nLive builds manifest updated (${readySlugs.length} ready): ${path.relative(ROOT_DIR, MANIFEST_PATH)}`);
  }
}

main();
