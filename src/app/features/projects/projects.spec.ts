import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTestTransloco } from '../../../testing/transloco-testing';
import { PROJECTS } from '../../data/projects';
import { Projects } from './projects';

describe('Projects', () => {
  async function render() {
    TestBed.configureTestingModule({
      imports: [Projects],
      providers: [provideRouter([]), provideTestTransloco()],
    });
    const fixture = TestBed.createComponent(Projects);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('lists every project with its stack and a link to its detail page', async () => {
    const root = await render();
    const cards = [...root.querySelectorAll('.project-card')];

    expect(root.querySelector('h1')).not.toBeNull();
    expect(cards.length).toBe(PROJECTS.length);
    cards.forEach((card, i) => {
      const link = card.querySelector<HTMLAnchorElement>('.project-card-link');
      expect(link?.getAttribute('href')).toContain(`/projects/${PROJECTS[i].slug}`);
      expect(card.querySelectorAll('.tag:not(.tag-primary)').length).toBe(PROJECTS[i].stack.length);
    });
  });
});
