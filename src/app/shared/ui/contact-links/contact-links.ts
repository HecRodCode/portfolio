import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { SITE } from '../../../core/site.config';
import { PROFILES } from '../../../data/profiles';
import { ExternalLink } from '../../directives/external-link';
import { Icon } from '../icon/icon';

/** Compact row of contact links (email + profiles), for places outside the contact page. */
@Component({
  selector: 'app-contact-links',
  imports: [TranslocoPipe, Icon, ExternalLink],
  templateUrl: './contact-links.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactLinks {
  protected readonly email = SITE.email;
  protected readonly profiles = PROFILES;
}
