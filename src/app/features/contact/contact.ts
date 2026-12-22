import { ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { SITE } from '../../core/site.config';
import { PROFILES } from '../../data/profiles';
import { ExternalLink } from '../../shared/directives/external-link';
import { Icon } from '../../shared/ui/icon/icon';

type CopyState = 'idle' | 'copied' | 'failed';

@Component({
  selector: 'app-contact',
  imports: [TranslocoPipe, Icon, ExternalLink],
  templateUrl: './contact.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly window = inject(DOCUMENT).defaultView;

  protected readonly site = SITE;
  protected readonly profiles = PROFILES;
  protected readonly copyState = signal<CopyState>('idle');

  private resetTimer?: ReturnType<typeof setTimeout>;

  protected async copyEmail(): Promise<void> {
    try {
      await this.window?.navigator.clipboard.writeText(SITE.email);
      this.copyState.set('copied');
    } catch {
      // Clipboard can be blocked (permissions, insecure context): the address stays visible to copy by hand.
      this.copyState.set('failed');
    }
    clearTimeout(this.resetTimer);
    this.resetTimer = setTimeout(() => this.copyState.set('idle'), 2500);
  }
}
