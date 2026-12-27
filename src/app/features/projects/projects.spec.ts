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

  it('lists every project with its cover, main stack and a link to its detail page', async () => {
    const root = await render();
    const cards = [...root.querySelectorAll('.project-card')];

    expect(root.querySelector('h1')).not.toBeNull();
    expect(cards.length).toBe(PROJECTS.length);
    cards.forEach((card, i) => {
      const link = card.querySelector<HTMLAnchorElement>('.project-card-link');
      expect(link?.getAttribute('href')).toContain(`/projects/${PROJECTS[i].slug}`);
      expect(card.querySelector('.cover')?.getAttribute('aria-label')).toBe(
        `projects.items.${PROJECTS[i].key}.coverAlt`,
      );
      const shown = card.querySelectorAll('.tag:not(.tag-primary)').length;
      expect(shown).toBe(Math.min(PROJECTS[i].stack.length, 4));
      const more = PROJECTS[i].stack.length - shown;
      expect(card.textContent?.includes(`+${more}`)).toBe(more > 0);
    });
  });
});
