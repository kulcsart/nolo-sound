import { getContent, type Artist, type Locale } from "@/lib/content";
import { ArtistGallery } from "./ArtistGallery";

type ArtistPhotosProps = {
  artist: Artist;
  locale: Locale;
  /** Big heading; defaults to "Photos" */
  heading?: string;
};

/** "Gallery / Photos" heading and photo wall; shows nothing if the artist has no photos */
export function ArtistPhotos({ artist, locale, heading }: ArtistPhotosProps) {
  if (!artist.gallery || artist.gallery.length === 0) return null;
  const { artistPage } = getContent(locale);

  return (
    <div className="flex w-full flex-col gap-10">
      <header className="flex flex-col gap-3">
        <span className="font-[family-name:var(--font-body)] text-[length:var(--text-label)] font-semibold tracking-[0.2em] text-warmtan">
          {artistPage.galleryLabel}
        </span>
        <h1 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] text-sand">
          {heading ?? artistPage.galleryHeading}
        </h1>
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
  );
}
