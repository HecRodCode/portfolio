import { RenderMode, ServerRoute } from '@angular/ssr';
import { LANGS } from './core/i18n/i18n.config';
import { PROJECTS } from './data/projects';

const prerenderLangs = async () => LANGS.map((lang) => ({ lang }));
const prerenderProjects = async () =>
  LANGS.flatMap((lang) => PROJECTS.map(({ slug }) => ({ lang, slug })));

/**
 * Static prerender: every page of every language is built as real HTML (HTTP 200 on GitHub Pages),
 * instead of relying on the 404.html fallback. Add new pages here when their route is added.
 */
export const serverRoutes: ServerRoute[] = [
  { path: ':lang', renderMode: RenderMode.Prerender, getPrerenderParams: prerenderLangs },
  { path: ':lang/about', renderMode: RenderMode.Prerender, getPrerenderParams: prerenderLangs },
  { path: ':lang/projects', renderMode: RenderMode.Prerender, getPrerenderParams: prerenderLangs },
  {
    path: ':lang/projects/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: prerenderProjects,
  },
  { path: ':lang/contact', renderMode: RenderMode.Prerender, getPrerenderParams: prerenderLangs },
  { path: ':lang/styles', renderMode: RenderMode.Prerender, getPrerenderParams: prerenderLangs },
  // Redirects (`/`, unknown languages) and unknown paths run in the browser
  { path: '**', renderMode: RenderMode.Client },
];
