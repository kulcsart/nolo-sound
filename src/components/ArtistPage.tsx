import { notFound } from "next/navigation";
import Link from "next/link";
import { getContent, type Locale } from "@/lib/content";
import { getArtistFeed } from "@/lib/social";
import { ArtistCard } from "./ArtistCard";
import { ArtistGallery } from "./ArtistGallery";
import { FeedCard } from "./FeedCard";
import { Nav } from "./sections/Nav";
import { Footer } from "./sections/Footer";

type ArtistPageProps = {
  slug: string;
  locale: Locale;
};

export async function ArtistPage({ slug, locale }: ArtistPageProps) {
  const { artists, artistPage } = getContent(locale);
  const artist = artists.find((a) => a.slug === slug);
  if (!artist) notFound();

  const feed = await getArtistFeed(artist);
  const socialLinks = [
    { label: "Instagram", href: artist.social?.instagram },
    { label: "TikTok", href: artist.social?.tiktok },
  ].filter((link) => link.href);

  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden bg-nearblack">
      <Nav locale={locale} />

      <section className="flex w-full flex-col bg-[#2d1f14] px-6 pb-[80px] pt-[140px] md:px-16 xl:px-[120px]">
        <ArtistCard artist={artist} locale={locale} />
      </section>

      <section className="w-full px-6 py-[80px] md:px-16 xl:px-[120px]">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10">
          <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col gap-3">
              <span className="font-[family-name:var(--font-body)] text-[length:var(--text-label)] font-semibold tracking-[0.2em] text-warmtan">
                {artistPage.feedLabel}
              </span>
              <h1 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] text-sand">
                {artistPage.feedHeading} {artist.name}
              </h1>
            </div>
            <div className="flex gap-6 font-[family-name:var(--font-body)] text-[length:var(--text-label)]">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bronze transition-colors hover:text-gold"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </header>

          {feed.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {feed.map((item) => (
                <FeedCard
                  key={item.id}
                  item={item}
                  locale={locale}
                  sourceLabel={artistPage.sourceLabels[item.source]}
                />
              ))}
            </div>
          ) : (
            <p className="font-[family-name:var(--font-heading)] text-[20px] italic text-sand">
              {artistPage.empty}
            </p>
          )}

          {artist.gallery && artist.gallery.length > 0 && (
            <div className="mt-10 flex flex-col gap-10">
              <header className="flex flex-col gap-3">
                <span className="font-[family-name:var(--font-body)] text-[length:var(--text-label)] font-semibold tracking-[0.2em] text-warmtan">
                  {artistPage.galleryLabel}
                </span>
                <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] text-sand">
                  {artistPage.galleryHeading}
                </h2>
              </header>
              <ArtistGallery
                photos={artist.gallery}
                alt={`${artistPage.photoAlt} ${artist.name}`}
                labels={{
                  close: artistPage.close,
                  previous: artistPage.previous,
                  next: artistPage.next,
                }}
              />
            </div>
          )}

          <Link
            href={locale === "hu" ? "/hu" : "/"}
            className="font-[family-name:var(--font-body)] text-[length:var(--text-label)] text-warmtan hover:text-ivory"
          >
            ← {artistPage.backHome}
          </Link>
        </div>
      </section>

      <Footer locale={locale} />
    </main>
  );
}
