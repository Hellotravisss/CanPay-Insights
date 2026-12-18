import type { Metadata } from 'next';
import CanadaRankingPage from '../../../components/ranking/CanadaRankingPage';

export const dynamic = 'force-static';

const PAGE_URL = 'https://canpayinsights.ca/rankings/canada-2026';
const IMAGE = 'https://canpayinsights.ca/blog/covers/rankings-2026-canada.png';
const title = 'How Your Pay Stacks Up in 2026: Canadian Pay Calculator Rankings';
const description =
  'Where your province and city rank among visitors to the CanPay Insights pay calculator in 2026, with take-home pay on the same salary in every province and territory.';

// Not linked from anywhere yet, and kept out of the index until launch.
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PAGE_URL },
  robots: { index: false, follow: true },
  openGraph: {
    title: 'How your pay stacks up in 2026',
    description,
    url: PAGE_URL,
    type: 'article',
    images: [{ url: IMAGE, width: 1200, height: 630, alt: 'How does your pay stack up?' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How your pay stacks up in 2026',
    description,
    images: [IMAGE],
  },
};

export default function CanadaUsageRankingPage() {
  return <CanadaRankingPage />;
}
