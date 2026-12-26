const name = 'Mohammed Shaham'
const photo = (id, alt, width, height, smallWidth = 560) => ({
  src: '/images/profile/' + id + '.webp',
  small: '/images/profile/' + id + '-small.webp',
  alt,
  width,
  height,
  smallWidth,
})

export const profile = {
  name,
  wordmark: 'SHAHAM.',
  headline: ['Creative AI', 'Frontend', 'Developer.'],
  get title() {
    return this.headline.join(' ').replace(/\.$/, '')
  },
  get pageTitle() {
    return this.name + ' — ' + this.title
  },
  description:
    'Portfolio of ' +
    name +
    ', a BCA graduate and creative frontend developer from Kerala, exploring software engineering, AI-assisted development and generative AI.',
  home: 'Kottakkal, Kerala',
  get location() {
    return this.home + ', India'
  },
  qualification: 'Bachelor of Computer Applications (BCA)',
  university: 'Bangalore North University',
  graduationYear: '2024',
  institute: 'Betterinu, Perinthalmanna',
  caption: "Building for today. Exploring what's next.",
  biography: [
    'I’m ' +
      name +
      ', a BCA graduate from Kottakkal, Kerala. At Betterinu in Perinthalmanna, I’m learning software development through practical projects, with a focus on frontend interfaces, application logic and AI-assisted development.',
    'I enjoy the point where design meets engineering: shaping how an interface feels and understanding what makes it work. I’m working toward AI engineering and want to apply what I learn to products with a clear purpose.',
  ],
  statement: 'Not there yet. Further than yesterday.',
  photos: {
    hero: photo(
      'hero',
      'Monochrome outdoor portrait of ' + name + ' looking to the right',
      1122,
      1402,
      640,
    ),
    outdoor: photo(
      'outdoor',
      name + ' leaning on a railing in front of palm trees',
      960,
      1280,
    ),
    portrait: photo(
      'portrait',
      'Portrait of ' + name + ' in a black jacket and shirt',
      1107,
      1421,
    ),
    train: photo(
      'train',
      name + ' wearing headphones by a train window',
      960,
      1280,
    ),
  },
  // Separate SVG pen strokes for the public brand mark, in drawing order.
  signature: {
    viewBox: '0 0 365 186',
    strokes: [
      'M73 58 Q48 54 13 88 C-6 108 88 148 80 167 C76 182 27 168 15 123 C6 89 15 40 25 33 C37 30 86 127 116 157',
      'M116 157 Q123 151 113 104 Q122 111 143 139 Q155 147 140 85 Q169 120 150 139 Q171 122 231 77 Q248 64 265 65',
      'M280 55 Q112 143 55 168 Q95 170 153 151 C212 133 253 100 355 78',
      'M218 89 Q235 77 242 44 L264 63 C219 52 171 35 190 15 C226 -18 323 58 277 112',
      'M218 18 Q274 87 315 145',
    ],
  },
  resume: '',
  email: 'shahamsham05@gmail.com',
  github: 'https://github.com/shaham-codes',
  linkedin: 'https://www.linkedin.com/in/mohammed-shaham-n-46985b357',
  instagram: 'https://www.instagram.com/shaham.n',
  contactHeading: ['Have something', 'in mind?'],
  invitation: 'Good things begin with a conversation.',
}
