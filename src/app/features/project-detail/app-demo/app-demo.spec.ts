import { TestBed } from '@angular/core/testing';
import { provideTestTransloco } from '../../../../testing/transloco-testing';
import { AppDemo } from './app-demo';

describe('AppDemo', () => {
  async function render() {
    TestBed.configureTestingModule({ imports: [AppDemo], providers: [provideTestTransloco()] });
    const fixture = TestBed.createComponent(AppDemo);
    fixture.componentRef.setInput('demo', { folder: 'images/app', screens: ['today'] });
    fixture.componentRef.setInput('base', 'projects.items.app');
    document.body.append(fixture.nativeElement);
    await fixture.whenStable();
    return { fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('does not download the video or show its controls until it is asked for', async () => {
    const { root } = await render();
    const video = root.querySelector('video')!;

    expect(video.preload).toBe('none');
    expect(video.controls).toBe(false);
  });

  it('plays the video, swaps the button for the controls and keeps the focus', async () => {
    const { fixture, root } = await render();
    const video = root.querySelector('video')!;
    video.tabIndex = 0; // jsdom does not focus media elements, unlike browsers
    const play = vi.spyOn(video, 'play').mockResolvedValue();

    root.querySelector<HTMLButtonElement>('.phone-play')!.click();
    await fixture.whenStable();

    expect(play).toHaveBeenCalledOnce();
    expect(video.controls).toBe(true);
    expect(root.querySelector('.phone-play')).toBeNull();
    expect(document.activeElement).toBe(video);
  });
});
