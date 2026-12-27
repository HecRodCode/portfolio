import { Project } from '../shared/models/project';

/** Projects, newest first. */
export const PROJECTS: readonly Project[] = [
  {
    slug: 'gymora',
    key: 'gymora',
    kind: 'mobile',
    year: 2026,
    status: 'done',
    logo: 'images/projects/gymora/logo.svg',
    cover: {
      type: 'phones',
      screens: [
        'images/projects/gymora/today.webp',
        'images/projects/gymora/workout.webp',
        'images/projects/gymora/weight.webp',
      ],
    },
    appDemo: {
      folder: 'images/projects/gymora',
      screens: [
        'today',
        'workout',
        'exercise',
        'warm-up',
        'calendar',
        'weight',
        'training',
        'photos',
      ],
    },
    highlights: ['offline', 'progress', 'photos', 'security'],
    stack: ['Flutter', 'Dart', 'Riverpod', 'Supabase', 'Drift', 'SQLite', 'PostgreSQL'],
    links: { repo: 'https://github.com/HecRodCode/Gymora' },
  },
  {
    slug: 'odontogamma-oriente',
    key: 'odontogamma',
    kind: 'web',
    year: 2026,
    status: 'wip',
    logo: 'images/projects/odontogamma/logo.svg',
    cover: { type: 'browser', image: 'images/projects/odontogamma/cover' },
    highlights: ['i18n', 'intake', 'security', 'deploy'],
    stack: [
      'Angular',
      'TypeScript',
      'Tailwind CSS',
      'Transloco',
      'Supabase',
      'Cloudinary',
      'Docker',
      'Nginx',
      'GitHub Actions',
    ],
    // Client work: the repository is private, so only the live site is linked.
    links: { demo: 'https://odontogammaoriente.com' },
  },
  {
    slug: 'e2e-lakehouse-aws',
    key: 'lakehouse',
    kind: 'data',
    year: 2026,
    status: 'done',
    cover: {
      type: 'flow',
      steps: [
        { name: 'Landing', detail: 'Parquet · S3' },
        { name: 'Bronze', detail: 'Iceberg · Spark' },
        { name: 'Silver', detail: 'Iceberg · Spark' },
        { name: 'Gold', detail: 'Iceberg · dbt' },
      ],
    },
    highlights: ['layers', 'rules', 'reconcile', 'gold'],
    stack: [
      'Python',
      'Apache Spark',
      'Apache Iceberg',
      'Amazon S3',
      'AWS Glue',
      'Amazon Athena',
      'dbt',
      'Terraform',
    ],
    links: { repo: 'https://github.com/HecRodCode/e2e-lakehouse-aws' },
  },
  {
    slug: 'kairo',
    key: 'kairo',
    kind: 'web',
    year: 2026,
    status: 'done',
    logo: 'images/projects/kairo/logo.webp',
    cover: { type: 'browser', image: 'images/projects/kairo/cover' },
    highlights: ['gateway', 'ai', 'data', 'realtime'],
    stack: ['Node.js', 'Express', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase', 'Groq', 'Railway'],
    links: {
      repo: 'https://github.com/MGLabs-us/kairo-integrative-project-turing',
      demo: 'https://kairoriwi.com',
    },
  },
];

export const findProject = (slug: string | null | undefined): Project | undefined =>
  PROJECTS.find((project) => project.slug === slug);
