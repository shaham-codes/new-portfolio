import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { profile } from './src/data/profile.js'
import { site } from './src/data/siteConfig.js'

// Generate crawlable metadata from the same profile used by React.
const metadata = {
  name: 'portfolio-metadata',
  transformIndexHtml() {
    const og = {
      title: profile.pageTitle,
      description: profile.description,
      type: 'website',
      image: site.origin + profile.photos.hero.src,
      'image:alt': profile.photos.hero.alt,
      ...(site.origin && { url: site.origin }),
    }
    return [
      { tag: 'title', children: profile.pageTitle, injectTo: 'head' },
      {
        tag: 'meta',
        attrs: { name: 'description', content: profile.description },
        injectTo: 'head',
      },
      ...Object.entries(og).map(([key, content]) => ({
        tag: 'meta',
        attrs: { property: 'og:' + key, content },
        injectTo: 'head',
      })),
    ]
  },
}
export default defineConfig({ plugins: [react(), tailwindcss(), metadata] })
