export type ProjectStatus = 'done' | 'wip';

/** What the project is, shown as a label: `projects.kind.<kind>` */
export type ProjectKind = 'web' | 'mobile' | 'data';

export interface ProjectLinks {
  readonly repo?: string;
  readonly demo?: string;
}

/** One stage of a data pipeline. Both texts are proper nouns, so they are not translated. */
export interface FlowStep {
  readonly name: string;
  readonly detail: string;
}

/**
 * Cover of a project, by what there is to show: a site inside a browser window, three app screens inside
 * phones, or the stages of a pipeline that has no interface. Paths are relative to `public/`.
 */
export type ProjectCover =
  /** `image` without its width: `<image>-800.webp` and `<image>-1600.webp`, both 16:10 */
  | { readonly type: 'browser'; readonly image: string }
  /** The second screen goes in the middle, in front */
  | { readonly type: 'phones'; readonly screens: readonly [string, string, string] }
  | { readonly type: 'flow'; readonly steps: readonly FlowStep[] };

/** Demo of a mobile app, which cannot be opened from a link: a recorded walkthrough and its screens. */
export interface AppDemo {
  /** Folder in `public/` with `demo.mp4`, `demo-poster.webp` and one `<screen>.webp` per screen (540x1170) */
  readonly folder: string;
  /** Keys of `projects.items.<key>.demo.screens.<screen>.{title,text}`, in display order */
  readonly screens: readonly string[];
}

/**
 * A portfolio project. Only untranslatable data lives here; its texts are in i18n under
 * `projects.items.<key>.{title,summary,coverAlt,problem,role,scope}` and `...highlights.<highlight>`.
 */
export interface Project {
  /** URL segment: `/:lang/projects/<slug>` */
  readonly slug: string;
  /** Translation key suffix */
  readonly key: string;
  readonly kind: ProjectKind;
  readonly year: number;
  readonly status: ProjectStatus;
  /** Square image in `public/`, for projects with a logo of their own */
  readonly logo?: string;
  readonly cover: ProjectCover;
  /** Only for mobile apps */
  readonly appDemo?: AppDemo;
  /** Keys of `projects.items.<key>.highlights.<highlight>`, in display order (3–4) */
  readonly highlights: readonly string[];
  /** Technology names are proper nouns, so they are not translated. The main ones go first. */
  readonly stack: readonly string[];
  readonly links: ProjectLinks;
}
