import { Routes } from '@angular/router';
import { langActivate, langMatch, redirectToPreferredLang } from './core/i18n/language.guards';
import { PageTitleKey } from './core/i18n/page-title.strategy';
import { findProject } from './data/projects';
import { projectExists } from './features/project-detail/project-exists.guard';

const projectTitle: PageTitleKey = (route) =>
  `projects.items.${findProject(route.paramMap.get('slug'))?.key}.title`;

const placeholder = () =>
  import('./features/placeholder/placeholder-page').then((m) => m.PlaceholderPage);

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: redirectToPreferredLang },
  {
    path: ':lang',
    canMatch: [langMatch],
    canActivate: [langActivate],
    loadComponent: () => import('./layout/shell/shell').then((m) => m.Shell),
    children: [
      // Temporary pages: each section replaces its placeholder in its own feature branch.
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./features/home/home').then((m) => m.Home),
        data: { titleKey: 'nav.home' },
      },
      {
        path: 'about',
        loadComponent: () => import('./features/about/about').then((m) => m.About),
        data: { titleKey: 'nav.about' },
      },
      {
        path: 'projects',
        loadComponent: () => import('./features/projects/projects').then((m) => m.Projects),
        data: { titleKey: 'nav.projects' },
      },
      {
        path: 'projects/:slug',
        canActivate: [projectExists],
        loadComponent: () =>
          import('./features/project-detail/project-detail').then((m) => m.ProjectDetail),
        data: { titleKey: projectTitle },
      },
      { path: 'contact', loadComponent: placeholder, data: { titleKey: 'nav.contact' } },
      {
        path: 'styles',
        loadComponent: () =>
          import('./features/styles-guide/styles-guide').then((m) => m.StylesGuide),
      },
    ],
  },
  { path: '**', redirectTo: redirectToPreferredLang },
];
