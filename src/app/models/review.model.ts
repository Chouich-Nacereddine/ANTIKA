import { Lang } from '../config/site.config';

/** Only `approved` reviews are shown to customers. */
export type ReviewStatus = 'pending' | 'approved' | 'rejected';

export interface Review {
  id: string;
  productId: number;
  author: string;
  city?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  lang: Lang;
  createdAt: string; // ISO date
  status: ReviewStatus;
}
