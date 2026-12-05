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
    server: { fs: { strict: false } },
    plugins: [{
      name: 'build-tag',
      transformIndexHtml: (html) => html
        .replace('</head>', `  <meta name="build" content="${build}" />\n</head>`)
        .replace('<div id="start">', `<div id="start">\n    <div class="build-tag" title="GitHub commit this page was built from">build ${build}</div>`),
    }],
  };
});
