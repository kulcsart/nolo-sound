import { notFound } from "next/navigation";
import Link from "next/link";
import { getContent, type Locale } from "@/lib/content";
import { artistHref } from "./ArtistCard";
import { ArtistPhotos } from "./ArtistPhotos";
import { Nav } from "./sections/Nav";
import { Footer } from "./sections/Footer";

type ArtistGalleryPageProps = {
  slug: string;
  locale: Locale;
};

/** Own page for an artist's photos, opened by the "Photos" button on the artist card */
export function ArtistGalleryPage({ slug, locale }: ArtistGalleryPageProps) {
  const { artists, artistPage } = getContent(locale);
  const artist = artists.find((a) => a.slug === slug);
  if (!artist?.gallery?.length) notFound();

  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden bg-nearblack">
      <Nav locale={locale} />

      <section className="w-full px-6 pb-[80px] pt-[140px] md:px-16 xl:px-[120px]">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10">
          <Link
            href={artistHref(artist, locale)}
            className="font-[family-name:var(--font-body)] text-[length:var(--text-label)] text-warmtan hover:text-ivory"
          >
            ← {artistPage.backToArtist}
          </Link>
          <ArtistPhotos artist={artist} locale={locale} heading={artist.name} />
        </div>
      </section>

      <Footer locale={locale} />
    </main>
  );
}
