export type ProjectStatus = 'done' | 'wip';

export interface ProjectLinks {
  readonly repo?: string;
  readonly demo?: string;
}

/**
 * A portfolio project. Only untranslatable data lives here; its texts are in i18n under
 * `projects.items.<key>.{title,summary,problem,role,scope}` and `...highlights.<highlight>`.
 */
export interface Project {
  /** URL segment: `/:lang/projects/<slug>` */
  readonly slug: string;
  /** Translation key suffix */
  readonly key: string;
  readonly year: number;
  readonly status: ProjectStatus;
  /** Keys of `projects.items.<key>.highlights.<highlight>`, in display order (3–4) */
  readonly highlights: readonly string[];
  /** Technology names are proper nouns, so they are not translated. */
  readonly stack: readonly string[];
  readonly links: ProjectLinks;
}
