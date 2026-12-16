import { profile } from './profile'

export const journey = [
  {
    date: profile.graduationYear,
    title: profile.qualification,
    description: 'Completed my degree at ' + profile.university + '.',
    photo: profile.photos.portrait,
    position: '50% 35%',
  },
  {
    date: 'Current',
    title: profile.institute,
    description:
      'I’m developing my software engineering skills through practical software projects.',
    areas: [
      'Frontend development',
      'JavaScript problem solving',
      'React application development',
      'Python and FastAPI',
      'AI-assisted development',
    ],
    photo: profile.photos.train,
    position: '50% 68%',
  },
  {
    date: 'Future direction',
    title: 'AI engineering',
    description:
      'I want to explore generative AI, LLM-powered applications and AI agents, and learn how to build AI-powered products.',
    photo: profile.photos.outdoor,
    position: '50% 24%',
  },
]

export const vision = {
  description:
    "I'm working toward a deeper understanding of artificial intelligence and software engineering. My next chapter is focused on exploring generative AI, intelligent applications and building products that bring ideas into the real world.",
  interests: [
    'AI Engineering',
    'Generative AI',
    'Large Language Models',
    'AI Agents',
    'AI-powered Product Development',
  ],
}
