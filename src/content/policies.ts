import type { Status } from './types';

/**
 * Policy pages. While status is not "published" the route renders a holding notice, is
 * marked noindex, is excluded from the sitemap and is not linked from the footer.
 * Paste approved policy copy into `body` (HTML) and set status to "published".
 */
export const policies: {
  slug: 'privacy' | 'terms';
  title: string;
  description: string;
  status: Status;
  effectiveDate: string | null;
  body: string;
}[] = [
  {
    slug: 'privacy',
    title: 'Privacy policy',
    description: 'How Smarkitals Group websites collect, use and protect personal information.',
    status: 'awaiting-approval',
    effectiveDate: null,
    body: '',
  },
  {
    slug: 'terms',
    title: 'Terms of use',
    description: 'Terms that apply to the use of the Smarkitals Group website.',
    status: 'awaiting-approval',
    effectiveDate: null,
    body: '',
  },
];
