import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  UrlTree,
  provideRouter,
} from '@angular/router';
import { PROJECTS } from '../../data/projects';
import { projectExists } from './project-exists.guard';

describe('projectExists', () => {
  const run = (slug: string) =>
    TestBed.runInInjectionContext(() =>
      projectExists(
        {
          paramMap: new Map([['slug', slug]]),
          parent: { paramMap: new Map([['lang', 'es']]) },
        } as unknown as ActivatedRouteSnapshot,
        {} as RouterStateSnapshot,
      ),
    );

  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  it('lets known projects through', () => {
    expect(run(PROJECTS[0].slug)).toBe(true);
  });

  it('sends unknown slugs to the project list', () => {
    const result = run('does-not-exist');
    expect(result instanceof UrlTree && result.toString()).toBe('/es/projects');
  });
});
