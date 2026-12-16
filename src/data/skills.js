export const capabilities = [
  {
    title: 'Frontend Development',
    description:
      'Building responsive, interactive and accessible web interfaces using React and JavaScript.',
    image: '/images/objects/computer.webp',
    small: '/images/objects/computer-small.webp',
    alt: 'Retro desktop computer with a curved glass screen',
    tags: ['React', 'JavaScript', 'Accessibility'],
  },
  {
    title: 'AI-Assisted Development',
    description:
      'Exploring how AI can improve planning, prototyping, development, debugging and software delivery.',
    image: '/images/objects/system.webp',
    small: '/images/objects/system-small.webp',
    alt: 'Machined metal plates aligned in an exploded view',
    tags: ['Planning', 'Prototyping', 'Debugging'],
  },
  {
    title: 'Creative Design',
    description:
      'Experimenting with typography, visual storytelling, interface design and cinematic digital experiences.',
    image: '/images/objects/puzzle.webp',
    small: '/images/objects/puzzle-small.webp',
    alt: 'Interlocking beams forming a geometric puzzle',
    tags: ['Type', 'Layout', 'Motion'],
  },
  {
    title: 'Application Development',
    description:
      'Developing a practical understanding of application architecture, state management, APIs and backend systems.',
    tags: ['State', 'APIs', 'Backend'],
  },
]

export const skills = [
  {
    category: 'Frontend',
    tools: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux Toolkit', 'React Router', 'Tailwind CSS'],
  },
  { category: 'Backend learning', tools: ['Python', 'FastAPI', 'REST API integration'] },
  { category: 'Development tools', tools: ['Git', 'GitHub'] },
  {
    category: 'AI-assisted development tools',
    tools: ['ChatGPT', 'Codex', 'Claude', 'Gemini', 'Cursor', 'Lovable', 'v0'],
  },
  { category: 'Design tools', tools: ['Figma'] },
]

export const workflow = {
  description:
    'AI is part of my creative and development process. I use it to explore ideas, understand unfamiliar concepts, prototype interfaces and improve the way I build software.',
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
        'Codex or Cursor can help draft a component. I review the changes and check how they fit into the rest of the application.',
    },
    {
      name: 'Debug',
      example:
        'I reproduce the issue first. Claude can suggest possible causes, which I can test one at a time.',
    },
    {
      name: 'Test',
      example:
        'Codex can suggest cases I might have missed. I decide what the expected behavior should be and run the checks.',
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
