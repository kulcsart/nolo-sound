import Image from "next/image";
import Link from "next/link";
import { Images, Music } from "lucide-react";
import { getContent, type Artist, type Locale } from "@/lib/content";
import AnimatedSection from "./animations/AnimatedSection";

type ArtistCardProps = {
  artist: Artist;
  locale: Locale;
  /** When set, the image and name link to the artist feed page */
  href?: string;
};

export function ArtistCard({ artist, locale, href }: ArtistCardProps) {
  const { artistPage } = getContent(locale);

  const image = (
    <Image
      src={artist.image}
      alt={artist.name}
      fill
      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
      sizes="(max-width: 1024px) 100vw, 600px"
    />
  );

  return (
    <div className="group mx-auto flex min-h-[500px] w-full max-w-[1200px] flex-col items-stretch lg:flex-row lg:items-start">
      {/* Image */}
      <AnimatedSection
        variant="slide-right"
        delay={0.1}
        className="relative aspect-square w-full overflow-hidden lg:w-auto lg:flex-1"
      >
        {href ? (
          <Link href={href} aria-label={artist.name}>
            {image}
          </Link>
        ) : (
          image
        )}
      </AnimatedSection>

      {/* Bio panel */}
      <AnimatedSection
        variant="slide-left"
        delay={0.25}
        className="flex flex-1 self-stretch bg-[#231812]"
      >
        <div className="flex w-full flex-col gap-12 p-8 md:p-16">
          <h2 className="font-[family-name:var(--font-heading)] text-[40px] text-[#f5deb3] md:text-[48px]">
            {href ? <Link href={href}>{artist.name}</Link> : artist.name}
          </h2>
          <div className="flex flex-col gap-4 border-l-[2px] border-[#c4a87c] py-4 pl-8 md:pl-11">
            {artist.teaser?.map((line, i) => (
              <p
                key={i}
                className="font-[family-name:var(--font-heading)] text-[20px] italic text-[#f5deb3]"
              >
                {line}
              </p>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {artist.presaves?.map((presave) => (
              <a
                key={presave.url}
                href={presave.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonBase} btn-gold-glow bg-gold text-nearblack hover:bg-goldshimmer`}
              >
                <Music size={16} aria-hidden />
                {artistPage.presaveLabel} · {presave.title.toUpperCase()}
              </a>
            ))}
            {artist.gallery && artist.gallery.length > 0 && (
              <Link
                href={`${artistHref(artist, locale)}/gallery`}
                className={`${buttonBase} border border-gold text-gold hover:bg-gold/10`}
              >
                <Images size={16} aria-hidden />
                {artistPage.photosButton}
              </Link>
            )}
            {href && (
              <Link
                href={href}
                className="arrow-hover inline-flex items-center gap-2 font-[family-name:var(--font-body)] text-[length:var(--text-label)] text-warmtan hover:text-ivory"
              >
                {artistPage.openFeed}
                <span className="arrow-icon" aria-hidden>
                  →
                </span>
              </Link>
            )}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}

const buttonBase =
  "inline-flex items-center gap-2 rounded-sm px-6 py-3 font-[family-name:var(--font-body)] text-[length:var(--text-date)] font-semibold tracking-wider transition-colors";

export function artistHref(artist: Artist, locale: Locale) {
  return `${locale === "hu" ? "/hu" : ""}/artists/${artist.slug}`;
}
