export const site = {
  edition: '2026',
  // Use the production HTTPS origin once a domain is available.
  origin: '',
  sections: {
    about: true,
    capabilities: true,
    work: true,
    skills: true,
    workflow: true,
    journey: true,
    repositories: true,
    certificates: false,
    gallery: true,
    contact: true,
  },
}

export const navigation = [
  'home',
  'work',
  'about',
  'skills',
  'journey',
  'contact',
].filter((id) => id === 'home' || site.sections[id])
