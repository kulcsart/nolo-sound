import type { Metadata } from "next";
import { ArtistGalleryPage } from "@/components/ArtistGalleryPage";
import { getContent } from "@/lib/content";

export function generateStaticParams() {
  return getContent("hu")
    .artists.filter((artist) => artist.gallery?.length)
    .map((artist) => ({ slug: artist.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { artists, artistPage } = getContent("hu");
  const artist = artists.find((a) => a.slug === slug);
  return artist ? { title: `${artist.name} — ${artistPage.galleryHeading} — Nolo Sound` } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ArtistGalleryPage slug={slug} locale="hu" />;
}
