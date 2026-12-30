import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { searchPages, siteOrigin } from './src/searchPages'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import PrivacyPolicyPage from './src/pages/PrivacyPolicyPage'
import TermsPage from './src/pages/TermsPage'

const escapeHtml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    {
      name: 'sdoes-search-pages',
      apply: 'build',
      async writeBundle({ dir }) {
        if (!dir) throw new Error('Missing output directory')
        const template = await readFile(join(dir, 'index.html'), 'utf8')
        // Keep the public app overview independent of the client bundle.
        const overview = await readFile('about.html', 'utf8')
        const keywords = template.match(/<meta name="keywords"[^>]*>/)?.[0]
        if (!keywords) throw new Error('Missing site keywords')
        await writeFile(join(dir, 'about.html'), overview.replace('<!-- keywords -->', () => keywords))
        const summary = overview.match(/<main>[\s\S]*?<\/main>/)?.[0]
        const styles = overview.match(/<style>([\s\S]*?)<\/style>/)?.[1]
        if (!summary || !styles) throw new Error('Missing app overview')
        for (const [path, page] of Object.entries(searchPages)) {
          const title = escapeHtml(page.title)
          const description = escapeHtml(page.description)
          const url = siteOrigin + path
          let html = template
            .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
            .replace(/(<link rel="canonical" href=")[^"]+/, `$1${url}`)
            .replace(/(<meta property="og:url" content=")[^"]+/, `$1${url}`)
            .replace(/(<meta (?:name|property)="(?:og:|twitter:)title" content=")[^"]+/g, `$1${title}`)
            .replace(/(<meta (?:name|property)="(?:og:|twitter:)?description"\s+content=")[^"]+/g, `$1${description}`)
          // The software and FAQ markup describes only the landing page.
          if (path !== '/') html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
          if (path === '/') {
            // Keep <div id="root"> empty so users never see an unstyled flash while React loads.
            // Crawlers without JS still read the full overview inside <noscript>.
            html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, () => `<noscript>${summary}</noscript>`)
          } else {
            const legalPage = path === '/privacy' ? PrivacyPolicyPage : path === '/terms' ? TermsPage : null
            const content = legalPage
              ? renderToStaticMarkup(createElement(StaticRouter, { location: path }, createElement(legalPage)))
              : `<h1>${title}</h1><p>${description}</p><a href="/">SDOES home</a>`
            html = html.replace(/<main\b[^>]*>[\s\S]*?<\/main>/, () => `<main>${content}</main>`)
          }
          await writeFile(join(dir, path === '/' ? 'index.html' : path.slice(1) + '.html'), html)
        }
      },
    },
  ],
  css: {
    postcss: {},
  },
})
