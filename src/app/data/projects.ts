import { Project } from '../shared/models/project';

/** Projects, newest first. */
export const PROJECTS: readonly Project[] = [
  {
    slug: 'odontogamma-oriente',
    key: 'odontogamma',
    year: 2026,
    status: 'wip',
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
    year: 2026,
    status: 'done',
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
    year: 2026,
    status: 'done',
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
