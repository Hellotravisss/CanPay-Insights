import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CanadaRankingPage from '../../../../components/ranking/CanadaRankingPage';
import { takeHomeTables } from '../../../../lib/takeHomeRanking';
import { DEFAULT_BRACKET, PLACES, buildBoards, placeBySlug, placeHeadline, usage } from '../../../../lib/usageRanking';

export const dynamic = 'force-static';
export const dynamicParams = false;

const MAIN_URL = 'https://canpayinsights.ca/rankings/canada-2026';
const SITE = 'https://canpayinsights.ca';

type Props = { params: Promise<{ place: string }> };

export function generateStaticParams() {
  return PLACES.map((p) => ({ place: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { place: slug } = await params;
  const place = placeBySlug(slug);
  if (!place) return {};
  const headline = placeHeadline(buildBoards(usage), place, takeHomeTables()[DEFAULT_BRACKET]);
  const image = `${SITE}/blog/covers/rankings-2026-${place.slug}.png`;
  const url = `${MAIN_URL}/${place.slug}`;
  const description = `How ${place.label} ranks among pay calculator visitors in 2026, with take-home pay on the same salary in every province and territory.`;
  return {
    title: `${place.name}: How Pay Stacks Up in 2026`,
    description,
    alternates: { canonical: MAIN_URL },
    robots: { index: false, follow: true }, // share targets: the main page is the one to index
    openGraph: {
      title: headline,
      description,
      url,
      type: 'article',
      images: [{ url: image, width: 1200, height: 630, alt: headline }],
    },
    twitter: {
      card: 'summary_large_image',
      title: headline,
      description,
      images: [image],
    },
  };
}

export default async function PlaceRankingPage({ params }: Props) {
  const { place: slug } = await params;
  const place = placeBySlug(slug);
  if (!place) notFound();
  return <CanadaRankingPage place={place} />;
}
