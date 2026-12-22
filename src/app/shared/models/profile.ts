import { IconName } from '../ui/icon/icon';

/** A public profile on another site (LinkedIn, GitHub...). */
export interface Profile {
  /** Translation key suffix: `contact.<key>` */
  readonly key: 'linkedin' | 'github';
  readonly icon: IconName;
  readonly url: string;
  /** Account name as shown on that site; not translated */
  readonly handle: string;
}
