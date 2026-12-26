import { profile } from './profile'

export const aiDirections = [
  'Generative AI',
  'Large language models',
  'AI agents',
  'AI product development',
]

export const journey = [
  {
    date: profile.graduationYear,
    title: profile.qualification,
    description: 'Completed my degree at ' + profile.university + '.',
  },
  {
    date: 'Current',
    title: profile.institute,
    description:
      'Learning software development through practical projects, with a focus on React, JavaScript problem solving, Python and FastAPI.',
    photo: null, // Optional education photograph: { src, alt, width, height }.
  },
  {
    date: 'Future direction',
    title: 'AI engineering',
    description:
      'I want to understand how generative models and agents work, and use that knowledge to build thoughtful AI products.',
  },
]
