import { aiDirections } from './journey'

export const capabilities = [
  {
    layout: 'visual-lead',
    title: 'Frontend Engineering',
    description:
      'Building responsive interfaces in React and JavaScript, with attention to accessibility, application state and how screens connect to APIs.',
    image: '/images/objects/computer.webp',
    small: '/images/objects/computer-small.webp',
    alt: 'Retro desktop computer with a curved glass screen',
    tags: ['Interfaces', 'State', 'APIs'],
  },
  {
    layout: 'split-right',
    title: 'AI-Assisted Development',
    description:
      'Using AI to explore approaches, prototype and investigate bugs, then reviewing and testing the changes myself.',
    image: '/images/objects/system.webp',
    small: '/images/objects/system-small.webp',
    alt: 'Machined metal plates aligned in an exploded view',
    tags: ['Planning', 'Prototyping', 'Debugging'],
  },
  {
    layout: 'split-left',
    title: 'Creative Development',
    description:
      'Experimenting with typography, visual storytelling, interface design and cinematic digital experiences.',
    image: '/images/objects/puzzle.webp',
    small: '/images/objects/puzzle-small.webp',
    alt: 'Interlocking beams forming a geometric puzzle',
    tags: ['Type', 'Layout', 'Motion'],
  },
]

export const skills = [
  {
    category: 'Frontend foundations',
    tools: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Redux Toolkit',
      'React Router',
      'Tailwind CSS',
    ],
  },
  {
    category: 'Backend learning',
    tools: ['Python', 'FastAPI', 'REST API integration'],
  },
  { category: 'Development & design tools', tools: ['Git', 'GitHub', 'Figma'] },
  {
    category: 'AI-assisted tools',
    tools: ['ChatGPT', 'Codex', 'Claude', 'Gemini', 'Cursor', 'Lovable', 'v0'],
  },
  { category: 'Future AI learning', tools: aiDirections },
]

export const workflow = {
  description:
    'I use AI to explore ideas and understand unfamiliar code. I decide what to build, review each change and verify the result in the browser.',
  portfolioExample:
    'This portfolio uses separate slots for real desktop and mobile screenshots. Their layout, keyboard navigation and behaviour in both themes can be checked before any project images are added.',
  steps: [
    {
      name: 'Idea',
      example:
        'I start with a problem I want to solve. ChatGPT can suggest questions that challenge my first assumptions.',
    },
    {
      name: 'Research',
      example:
        'Gemini or Claude can explain an unfamiliar concept. I check the details against documentation and try a small example.',
    },
    {
      name: 'Design',
      example:
        'I can compare a quick prototype from v0 or Lovable with a sketch in Figma, then decide which layout reads best.',
    },
    {
      name: 'Build',
      example:
        'Codex or Cursor can help draft a component. I read the diff, check how it fits into the application and make sure I can explain the result.',
    },
    {
      name: 'Debug',
      example:
        'I reproduce the issue first. Claude can suggest possible causes, which I can test one at a time.',
    },
    {
      name: 'Test',
      example:
        'Codex can suggest cases I might have missed. I define the expected behaviour and run the checks with the keyboard and across screen sizes.',
    },
    {
      name: 'Improve',
      example:
        'I can ask ChatGPT for a critique, then revisit the original problem and decide which changes would actually help.',
    },
  ],
}

export const repositories = [
  {
    name: 'leet--code--problems',
    description:
      'I’m practicing JavaScript problem solving as I learn about data structures and algorithms.',
    technology: 'JavaScript',
    url: 'https://github.com/shaham-codes/leet--code--problems',
  },
]
