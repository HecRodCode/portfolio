import { TestBed } from '@angular/core/testing';
import { provideTestTransloco } from '../../../testing/transloco-testing';
import { SITE } from '../../core/site.config';
import { Contact } from './contact';

describe('Contact', () => {
  async function render() {
    TestBed.configureTestingModule({ imports: [Contact], providers: [provideTestTransloco()] });
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    return fixture;
  }

  it('shows the email and links to LinkedIn and GitHub in a new tab', async () => {
    const root = (await render()).nativeElement as HTMLElement;

    expect(root.querySelector(`a[href="mailto:${SITE.email}"]`)?.textContent).toContain(SITE.email);
    for (const url of [SITE.linkedin, SITE.github]) {
      expect(root.querySelector<HTMLAnchorElement>(`a[href="${url}"]`)?.target).toBe('_blank');
    }
  });

  it('copies the email and announces it', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    const fixture = await render();
    const root = fixture.nativeElement as HTMLElement;

    root.querySelector<HTMLButtonElement>('button')!.click();
    await fixture.whenStable();

    expect(writeText).toHaveBeenCalledWith(SITE.email);
    expect(root.querySelector('[aria-live]')?.textContent).toContain('contact.copied');
  });

  it('tells the visitor when copying is not possible', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('blocked'));
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    const fixture = await render();
    const root = fixture.nativeElement as HTMLElement;

    root.querySelector<HTMLButtonElement>('button')!.click();
    await fixture.whenStable();

    expect(root.querySelector('[aria-live]')?.textContent).toContain('contact.copyFailed');
  });
});
