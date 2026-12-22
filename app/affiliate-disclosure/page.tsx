import type { Metadata } from 'next';
import AffiliateDisclosurePage from '../../components/AffiliateDisclosurePage';

export const metadata: Metadata = {
  title: 'Affiliate & Referral Disclosure',
  description:
    'CanPay Insights has no paid referral links right now. If we add one, it will be named here and labelled where it appears. It never affects our calculator or recommendations.',
  alternates: { canonical: 'https://canpayinsights.ca/affiliate-disclosure' },
  openGraph: {
    title: 'Affiliate & Referral Disclosure — CanPay Insights',
    description: 'No paid referral links right now, and nothing that affects our numbers.',
    url: 'https://canpayinsights.ca/affiliate-disclosure',
  },
};

export default function AffiliateDisclosure() {
  return <AffiliateDisclosurePage />;
}
