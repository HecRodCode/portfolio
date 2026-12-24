import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { provideTestTransloco } from '../../../testing/transloco-testing';
import { PROJECTS } from '../../data/projects';
import { ProjectDetail } from './project-detail';

describe('ProjectDetail', () => {
  // Not every project has a public repository (client work links only to the live site).
  const project = PROJECTS.find(({ links }) => links.repo) ?? PROJECTS[0];

  async function render() {
    TestBed.configureTestingModule({
      imports: [ProjectDetail],
      providers: [
        provideRouter([]),
        provideTestTransloco(),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ slug: project.slug })) },
        },
      ],
    });
    const fixture = TestBed.createComponent(ProjectDetail);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('shows the title, every highlight and the whole stack', async () => {
    const root = await render();

    expect(root.querySelector('h1')?.textContent).toContain(`projects.items.${project.key}.title`);
    expect(root.querySelectorAll('.list-bullets li').length).toBe(project.highlights.length);
    expect(root.querySelectorAll('#project-stack + ul .tag').length).toBe(project.stack.length);
  });

  it('links to the repository in a new tab and back to the list', async () => {
    const root = await render();
    const repo = root.querySelector<HTMLAnchorElement>(`a[href="${project.links.repo}"]`);

    expect(repo?.target).toBe('_blank');
    expect(root.querySelector('.back-link')?.getAttribute('href')).toContain('/projects');
  });
});
