import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { caseStudies } from './src/data/projects.js'
import { getPageMetadata } from './src/data/metadata.js'
import { site } from './src/data/siteConfig.js'

const metadataBlock =
  /<!-- portfolio metadata -->[\s\S]*?<!-- end portfolio metadata -->/
const escapeHtml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

function renderMetadata(project) {
  const { title, url, names, properties } = getPageMetadata(project)
  return [
    '<!-- portfolio metadata -->',
    '<title>' + escapeHtml(title) + '</title>',
    ...Object.entries(names).map(
      ([name, value]) =>
        '<meta name="' + name + '" content="' + escapeHtml(value) + '">',
    ),
    ...Object.entries(properties).map(
      ([name, value]) =>
        '<meta property="' + name + '" content="' + escapeHtml(value) + '">',
    ),
    url ? '<link rel="canonical" href="' + escapeHtml(url) + '">' : '',
    '<!-- end portfolio metadata -->',
  ]
    .filter(Boolean)
    .join('\n    ')
}

const metadata = {
  name: 'portfolio-metadata',
  transformIndexHtml(html, { originalUrl }) {
    const pathname = originalUrl?.split('?')[0]?.replace(/\/$/, '')
    const project =
      site.sections.work &&
      caseStudies.find(({ slug }) => pathname === '/work/' + slug)
    return html.replace(metadataBlock, renderMetadata(project))
  },
  async writeBundle({ dir }, bundle) {
    if (!dir || !site.sections.work || !bundle['index.html']) return
    const { source } = bundle['index.html']
    const output = join(dir, 'work')
    await mkdir(output, { recursive: true })
    await Promise.all(
      caseStudies.map((project) =>
        writeFile(
          join(output, project.slug + '.html'),
          String(source).replace(metadataBlock, renderMetadata(project)),
        ),
      ),
    )
  },
}

export default defineConfig({ plugins: [react(), tailwindcss(), metadata] })
