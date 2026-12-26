// Set screens.desktop, screens.mobile and optional screens.details to real images
// with { src, alt, width, height }. Empty slots show labelled placeholders.
export const projects = [
  {
    slug: 'betterinu-football-league',
    name: 'Betterinu Football League',
    shortName: 'Betterinu League',
    group: 'featured',
    category: 'Sports platform',
    status: 'Completed',
    description:
      'A digital platform for an institutional football league, bringing teams, fixtures, standings and tournament management together.',
    study: {
      problem:
        'Supporters return throughout a season with different questions. Before a match, they want to know who plays next. After the final whistle, they want to see how the result changes the table.',
      scope:
        'The brief separates two needs: following the competition as a supporter and running it as an organiser. The public and organisational views are distinct parts of the project scope.',
    },
    stack: [],
    screens: {},
    github: '',
    live: '',
  },
  {
    slug: 'netflix-clone',
    name: 'Netflix Clone',
    group: 'featured',
    category: 'Frontend application',
    status: 'Learning project',
    role: 'Frontend development',
    description:
      'A React practice project for browsing films by category and opening a trailer.',
    study: {
      problem:
        'Recreate the path from finding a film to watching its trailer as a focused frontend exercise.',
      contribution:
        'Connected the React browsing interface and trailer route to TMDB and used Firebase to track sign-in state.',
      features: [
        'Firebase sign-in flow',
        'Popular, top-rated and upcoming film rows',
        'A trailer page with a YouTube embed',
      ],
      technical:
        'A reusable row component requests a different TMDB category through its inputs. The player uses the film ID in the route to request the associated videos.',
      learning:
        'The project provided practice with reusable components, third-party data and navigation that responds to authentication state.',
    },
    flow: [
      'Sign in',
      'Browse film categories',
      'Choose a title',
      'Open the trailer player',
    ],
    stack: ['React', 'React Router', 'Firebase', 'TMDB API', 'CSS'],
    screens: {},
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
    role: 'Frontend development',
    description:
      'A React exercise in account flows, application state and administration interfaces.',
    study: {
      problem:
        'Connect account forms and a dashboard into a complete practice flow with local data.',
      contribution:
        'Connected the account forms to JSON Server and used React state and routing to carry the flow from sign-up to the dashboard.',
      features: [
        'Local sign-up and sign-in forms',
        'Dashboard with a user’s name and email and illustrative activity',
        'Sign-out and return to sign-in',
      ],
      technical:
        'React state holds form values, JSON Server supplies the local data and React Router handles navigation.',
      challenges:
        'The exercise uses client-side session logic. Production account security would require server-side session and authorisation checks.',
      learning:
        'The project provided practice connecting form state, API responses and navigation across multiple screens.',
    },
    flow: ['Create an account', 'Sign in', 'View the dashboard', 'Sign out'],
    stack: ['React', 'React Router', 'Tailwind CSS', 'JSON Server'],
    screens: {},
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
      'A sports storefront prototype exploring product discovery, cart state and simulated checkout.',
    study: {
      problem:
        'Connect product discovery, variant selection and checkout into a coherent storefront prototype.',
      features: [
        'Sortable catalogue and individual product pages',
        'Cart and wishlist',
        'Simulated sign-in and checkout',
      ],
      technical:
        'Separate React contexts hold cart, wishlist and customer state. The shopping flow uses a local mock API.',
      challenges:
        'Production authentication, payments and server-side inventory handling are still ahead.',
      learning:
        'The prototype provides practice coordinating state across shopping screens and separating shopping concerns.',
    },
    flow: [
      'Browse products',
      'Choose a variant',
      'Review the cart',
      'Simulate checkout',
    ],
    stack: ['React', 'React Router', 'Tailwind CSS', 'Axios', 'JSON Server'],
    screens: {},
    github: '',
    live: '',
  },
  {
    name: 'Global Fan Voting Platform',
    group: 'concept',
    description: 'A fan participation and football voting concept.',
  },
  {
    name: 'AI-Powered Product',
    group: 'concept',
    description:
      'A planned exploration of practical generative AI applications.',
  },
]

export const caseStudies = projects.filter((project) => project.slug)
