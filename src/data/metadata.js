import { profile } from './profile.js'
import { site } from './siteConfig.js'

export function getPageMetadata(project) {
  const title = project
    ? project.name + ' — ' + profile.name
    : profile.pageTitle
  const description = project?.description || profile.description
  const photo =
    project?.screens?.desktop || project?.images?.[0] || profile.photos.hero
  const image = site.origin + photo.src
  const url =
    site.origin && site.origin + (project ? '/work/' + project.slug : '/')
  return {
    title,
    url,
    names: {
      description,
      'twitter:card': 'summary_large_image',
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': image,
      'twitter:image:alt': photo.alt,
    },
    properties: {
      'og:title': title,
      'og:description': description,
      'og:image': image,
      'og:image:alt': photo.alt,
      'og:type': 'website',
      ...(url ? { 'og:url': url } : {}),
    },
  }
}
