import { Project } from '../shared/models/project';

/** Projects, newest first. */
export const PROJECTS: readonly Project[] = [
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
];

export const findProject = (slug: string | null | undefined): Project | undefined =>
  PROJECTS.find((project) => project.slug === slug);
