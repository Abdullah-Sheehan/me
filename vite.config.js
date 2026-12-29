import { readFileSync, writeFileSync, readdirSync, mkdirSync, renameSync, rmSync, existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The GitHub Pages workflow fills these in automatically, so you normally leave them alone.
// SITE_URL: full address without a trailing slash, e.g. 'https://abdullah-sheehan.github.io/me'.
// BASE_PATH: the part after the domain, e.g. '/me' (empty for a custom domain).
const SITE_URL = process.env.SITE_URL || ''
const BASE_PATH = process.env.BASE_PATH || ''

// The admin dashboard's secret address: <your site>/ctkvwaz078j37e4euszg6mcu/ (for example https://abdullah-sheehan.github.io/me/ctkvwaz078j37e4euszg6mcu/).
// Nothing on the site links to it. To move it, change these letters to any other random ones and push.
// While running `npm run dev` it is at http://localhost:5173/admin/ instead.
const ADMIN_PATH = 'ctkvwaz078j37e4euszg6mcu'

// base './' makes the build work from any folder or host (GitHub Pages, Vercel, Netlify).
export default defineConfig({
  base: './',
  build: { rollupOptions: { input: { main: 'index.html', admin: 'admin/index.html' }, output: { chunkFileNames: 'assets/shared-[hash].js' } } },
  plugins: [
    react(),
    adminDashboard(),
    {
      name: 'site-url',
      transformIndexHtml: (html) =>
        html
          .replaceAll('%OG_IMAGE%', SITE_URL ? `${SITE_URL}/og.png` : 'og.png')
          .replace(/\s*<meta property="og:url" content="%SITE_URL%\/" \/>/, SITE_URL ? `\n    <meta property="og:url" content="${SITE_URL}/" />\n    <link rel="canonical" href="${SITE_URL}/" />` : ''),
      // 404.html is served for any missing path, so its links must be absolute: build them from BASE_PATH.
      generateBundle() {
        const html = readFileSync('404.template.html', 'utf8').replaceAll('%BASE%', BASE_PATH)
        this.emitFile({ type: 'asset', fileName: '404.html', source: html })
      },
    },
  ],
})

// Puts the dashboard at its secret address in the build, and (only with `npm run dev`) lets it
// read and save the JSON files in src/content on your computer.
function adminDashboard() {
  return {
    name: 'admin-dashboard',
    closeBundle() {
      if (!existsSync('dist/admin')) return
      rmSync(`dist/${ADMIN_PATH}`, { recursive: true, force: true })
      renameSync('dist/admin', `dist/${ADMIN_PATH}`)
    },
    configureServer(server) {
      server.middlewares.use('/__admin/content', (req, res) => {
        const files = Object.fromEntries(readdirSync('src/content').filter((f) => f.endsWith('.json'))
          .map((f) => [f.replace('.json', ''), JSON.parse(readFileSync(`src/content/${f}`, 'utf8'))]))
        res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(files))
      })
      server.middlewares.use('/__admin/save', (req, res) => {
        let body = ''
        req.on('data', (c) => { body += c })
        req.on('end', () => {
          const { files, uploads = [] } = JSON.parse(body)
          for (const [name, data] of Object.entries(files)) {
            if (!/^[A-Za-z]+$/.test(name)) continue
            writeFileSync(`src/content/${name}.json`, JSON.stringify(data, null, 2) + '\n')
          }
          mkdirSync('public/images', { recursive: true })
          for (const u of uploads) if (/^[a-z0-9-]+$/.test(u.id)) writeFileSync(`public/images/${u.id}.jpg`, Buffer.from(u.base64, 'base64'))
          res.end('ok')
        })
      })
    },
  }
}
