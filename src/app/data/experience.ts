export interface ExperienceItem {
  /** Translation key suffix: `about.experience.items.<key>.{period,role,place,description}` */
  readonly key: string;
  /** Keys of `about.experience.items.<key>.highlights.<highlight>`, in display order */
  readonly highlights: readonly string[];
  /** Technology names are proper nouns, so they are not translated. */
  readonly stack: readonly string[];
}

/** Work experience, newest first. */
export const EXPERIENCE: readonly ExperienceItem[] = [
  {
    key: 'nextAuditLead',
    highlights: ['architecture', 'features', 'infra'],
    stack: ['Angular', 'NestJS', 'Prisma', 'PostgreSQL', 'Docker', 'OVH', 'GitHub Actions'],
  },
  {
    key: 'nextAuditIntern',
    highlights: ['auth', 'ui', 'deploy', 'storage'],
    stack: ['Angular', 'NestJS', 'PostgreSQL', 'Docker', 'Nginx', 'GitHub Actions', 'AWS'],
  },
];
