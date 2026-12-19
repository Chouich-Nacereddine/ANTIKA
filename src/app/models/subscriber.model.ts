import { Lang } from '../config/site.config';

export interface Subscriber {
  email: string;
  lang: Lang;
  /** When the person agreed to receive the newsletter (ISO date). */
  consentAt: string;
}
