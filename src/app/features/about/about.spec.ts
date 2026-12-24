import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTestTransloco } from '../../../testing/transloco-testing';
import { EXPERIENCE } from '../../data/experience';
import { SKILL_GROUPS } from '../../data/skills';
import { About } from './about';

describe('About', () => {
  async function render() {
    TestBed.configureTestingModule({
      imports: [About],
      providers: [provideRouter([]), provideTestTransloco()],
    });
    const fixture = TestBed.createComponent(About);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the story, the facts, every skill and the education entries', async () => {
    const root = await render();

    expect(root.querySelector('h1')).not.toBeNull();
    expect(root.querySelectorAll('.story-block').length).toBe(3);
    expect(root.querySelectorAll('.facts-row').length).toBe(4);
    expect(root.querySelectorAll('.facts-icon svg').length).toBe(4);

    const total = SKILL_GROUPS.reduce((sum, group) => sum + group.items.length, 0);
    expect(root.querySelectorAll('.skill').length).toBe(total);
    expect(root.querySelectorAll('#education .timeline-item').length).toBe(2);
  });

  it('shows a logo (image or icon) for every skill', async () => {
    const root = await render();
    const skills = [...root.querySelectorAll('.skill')];
    expect(skills.every((skill) => skill.querySelector('img, app-icon'))).toBe(true);
  });

  it('has an in-page index (no numbers) pointing at every section', async () => {
    const root = await render();
    const links = [...root.querySelectorAll<HTMLAnchorElement>('.toc-link')];

    const ids = links.map((link) => link.getAttribute('href')!.split('#')[1]);

    expect(ids).toEqual(['story', 'experience', 'stack', 'education']);
    for (const id of ids) expect(root.querySelector(`#${id}`)).not.toBeNull();
  });

  it('lists every job with its highlights and stack', async () => {
    const root = await render();
    const items = [...root.querySelectorAll('#experience .timeline-item')];

    expect(items.length).toBe(EXPERIENCE.length);
    items.forEach((item, i) => {
      expect(item.querySelectorAll('.timeline-points li').length).toBe(
        EXPERIENCE[i].highlights.length,
      );
      expect(item.querySelectorAll('.tag').length).toBe(EXPERIENCE[i].stack.length);
    });
    expect(root.querySelector('#experience p.card')).toBeNull();
  });

  it('has no calls to action: navigation lives in the sidebar', async () => {
    const root = await render();
    expect(root.querySelector('a.btn')).toBeNull();
  });
});
