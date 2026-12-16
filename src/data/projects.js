// For each case study, add real screenshots to images as { src, alt }.
// The first image becomes the cover. Empty image lists show a labelled poster.
export const projects = [
  {
    slug: 'betterinu-football-league',
    name: 'Betterinu Football League',
    shortName: 'Betterinu League',
    group: 'featured',
    category: 'Sports platform',
    status: 'Completed',
    description:
      'An interactive digital platform designed for an institutional football league, bringing team information, fixtures, standings and tournament management into a unified experience.',
    notes: [
      {
        title: 'The brief',
        copy: 'A football league gives people a reason to return throughout a season. Before a match, the first question is who plays next. After the final whistle, it’s how the result changes the table.',
      },
      {
        title: 'Two perspectives',
        copy: 'The project brings those questions together with the needs of the people organising the tournament. The public side of the brief centres on following a team, while the organisational side centres on running the competition.',
      },
    ],
    stack: [],
    poster: 'BFL',
    images: [],
    github: '',
    live: '',
  },
  {
    slug: 'netflix-clone',
    name: 'Netflix Clone',
    shortName: 'Netflix Clone',
    group: 'featured',
    category: 'Frontend application',
    status: 'Learning project',
    description:
      'A frontend development project inspired by Netflix’s content browsing experience, built as part of my practical web development journey.',
    notes: [
      {
        title: 'Browsing by category',
        copy: 'A reusable React component requests film data from TMDB. Changing the category lets the same component display rows of popular, top-rated and upcoming films.',
      },
      {
        title: 'From film to trailer',
        copy: 'Each title links to a player route using its film ID. The player requests the associated videos and embeds a YouTube clip. Firebase tracks sign-in state and the app routes visitors between the login and home screens.',
      },
    ],
    flow: ['Sign in', 'Browse film categories', 'Choose a title', 'Open the trailer player'],
    stack: ['React', 'React Router', 'Firebase', 'TMDB API', 'CSS'],
    poster: 'NC',
    images: [],
    github: 'https://github.com/shaham-codes/Netflix-Clone',
    live: '',
  },
  {
    slug: 'user-admin',
    name: 'User & Admin Management System',
    shortName: 'User & Admin',
    group: 'featured',
    category: 'Application development',
    status: 'Learning project',
    description:
      'A React-based learning project focused on user management, administration interfaces, application state and authentication-related workflows.',
    notes: [
      {
        title: 'Account flows',
        copy: 'The project connects sign-up and sign-in forms to a local JSON Server API. React state holds the form values and React Router handles navigation to a dashboard.',
      },
      {
        title: 'A practice dashboard',
        copy: 'The dashboard displays the signed-in user’s name and email alongside illustrative activity data. Sign-out returns the visitor to the sign-in screen. The session logic is a client-side exercise.',
      },
    ],
    flow: ['Create an account', 'Sign in', 'View the dashboard', 'Sign out'],
    stack: ['React', 'React Router', 'Tailwind CSS', 'JSON Server'],
    poster: 'U/A',
    images: [],
    github: 'https://github.com/shaham-codes/user--admin',
    live: '',
  },
  {
    slug: 'sportify',
    name: 'Sportify',
    group: 'building',
    category: 'Sports e-commerce',
    status: 'In development',
    description:
      'A sports-focused e-commerce project currently in development, exploring product discovery, shopping experiences, authentication and application logic.',
    notes: [
      {
        title: 'The storefront',
        copy: 'The current prototype connects a sortable product catalogue with individual product pages. Separate React contexts keep track of the cart, wishlist and signed-in customer.',
      },
      {
        title: 'Still in development',
        copy: 'The shopping flow runs against a local mock API. Sign-in and payment outcomes are simulated. Production authentication, payment processing and server-side inventory handling are still ahead.',
      },
    ],
    flow: ['Browse products', 'Choose a variant', 'Review the cart', 'Simulate checkout'],
    stack: ['React', 'React Router', 'Tailwind CSS', 'Axios', 'JSON Server'],
    poster: 'Sportify',
    images: [],
    github: '',
    live: '',
  },
  {
    name: 'Global Fan Voting Platform',
    group: 'concept',
    category: 'Fan engagement',
    status: 'Concept',
    description:
      'A product concept exploring how football supporters around the world could participate in interactive fan voting and community engagement.',
  },
  {
    name: 'AI-Powered Product',
    group: 'concept',
    category: 'Artificial intelligence',
    status: 'Planned',
    description:
      'An upcoming exploration into AI-powered product development and practical generative AI applications.',
  },
].map((project, i) => ({ ...project, number: String(i + 1).padStart(2, '0') }))

export const caseStudies = projects.filter((project) => project.slug)
