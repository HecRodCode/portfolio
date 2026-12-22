import { SITE } from '../core/site.config';
import { Profile } from '../shared/models/profile';

export const PROFILES: readonly Profile[] = [
  { key: 'linkedin', icon: 'linkedin', url: SITE.linkedin, handle: 'in/héctor-rios' },
  { key: 'github', icon: 'github', url: SITE.github, handle: 'HecRodCode' },
];
