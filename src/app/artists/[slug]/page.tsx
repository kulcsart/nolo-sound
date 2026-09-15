import type { Metadata } from "next";
import { ArtistPage } from "@/components/ArtistPage";
import { getContent } from "@/lib/content";

// Social posts are re-fetched at most once an hour
export const revalidate = 3600;

export function generateStaticParams() {
  return getContent("en").artists.map((artist) => ({ slug: artist.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artist = getContent("en").artists.find((a) => a.slug === slug);
  return artist ? { title: `${artist.name} — Nolo Sound` } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ArtistPage slug={slug} locale="en" />;
}
