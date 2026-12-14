import { getContent, type Locale } from "@/lib/content";
import { ArtistCard, artistHref } from "../ArtistCard";
import { ArtistPhotos } from "../ArtistPhotos";

type ArtistsSectionProps = {
  locale?: Locale;
};

export function ArtistsSection({ locale = "en" }: ArtistsSectionProps) {
  const { artists } = getContent(locale);

  return (
    <section
      id="artists"
      className="flex w-full flex-col items-start gap-[80px] bg-[#2d1f14] px-6 py-[80px] md:px-16 xl:px-[120px]"
    >
      {artists.map((artist) => (
        <div key={artist.slug} className="mx-auto flex w-full max-w-[1200px] flex-col gap-[80px]">
          <ArtistCard artist={artist} locale={locale} href={artistHref(artist, locale)} />
          <ArtistPhotos artist={artist} locale={locale} />
        </div>
      ))}
    </section>
  );
}

export default ArtistsSection;
