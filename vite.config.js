import { defineConfig } from 'vite';
import { execSync } from 'node:child_process';

// The build carries the GitHub commit it came from, so anyone can check that the
// published page matches main. "-dirty" marks a build with uncommitted changes:
// never publish one of those.
function commit() {
  try {
    const h = execSync('git rev-parse --short=7 HEAD').toString().trim();
    const dirty = execSync('git status --porcelain --untracked-files=no -- src index.html public vite.config.js package.json').toString().trim();
    return dirty ? h + '-dirty' : h;
  } catch { return 'unknown'; }
}

export default defineConfig(() => {
  const build = commit();
  return {
    base: './',
    define: { __BUILD__: JSON.stringify(build) },
    build: { target: 'es2020', assetsInlineLimit: 0, chunkSizeWarningLimit: 4000 },
    // "Chat gpt/" is a separate copy of the project: keep the dev server out of it.
    optimizeDeps: { entries: ['index.html'] },
    server: {
      fs: { strict: false, deny: ['.env', '.env.*', '**/Chat gpt/**'] },
      watch: { ignored: ['**/Chat gpt/**', '**/film-src/**'] },
    },
    plugins: [{
      name: 'hide-chat-gpt',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (decodeURIComponent(req.url || '').includes('/Chat gpt/')) { res.statusCode = 404; return res.end(); }
          next();
        });
      },
    }, {
      name: 'build-tag',
      transformIndexHtml: (html) => html
        .replace('<meta charset="utf-8" />', `<meta charset="utf-8" />\n<meta name="build" content="${build}" />`)
        // the safety net and its stills list carry the build too, so an old cached copy is never used
        .replace('src="./stills/manifest.js"', `src="./stills/manifest.js?v=${build}"`)
        .replace('src="./safety/net.js"', `src="./safety/net.js?v=${build}"`)
        .replace('<div id="start">', `<div id="start">\n    <div class="build-tag" title="GitHub commit this page was built from">build ${build}</div>`),
    }],
  };
});
