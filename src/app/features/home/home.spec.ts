import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTestTransloco } from '../../../testing/transloco-testing';
import { SITE } from '../../core/site.config';
import { Home } from './home';

describe('Home', () => {
  it('shows the name, the portrait and links to about, projects, contact and the CV', async () => {
    TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([]), provideTestTransloco()],
    });
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('h1')?.textContent).toContain(SITE.name);
    const hrefs = [...root.querySelectorAll('.hero-actions > a.btn')].map((a) =>
      a.getAttribute('href'),
    );
    expect(hrefs).toEqual(['/es/about', '/es/projects', '/es/contact', SITE.cv]);
    expect(root.querySelector('img')?.getAttribute('alt')).toBeTruthy();

    // Contact is reachable without leaving the first screen
    expect(root.querySelector(`.contact-links a[href="mailto:${SITE.email}"]`)).not.toBeNull();
    for (const url of [SITE.linkedin, SITE.github]) {
      const link = root.querySelector<HTMLAnchorElement>(`.contact-links a[href="${url}"]`);
      expect(link?.getAttribute('aria-label')).toBeTruthy();
    }
  });
});
