import Image from "next/image";
import { getContent, type Locale } from "@/lib/content";
import AnimatedSection from "../animations/AnimatedSection";

type ArtistsSectionProps = {
  locale?: Locale;
};

export function ArtistsSection({ locale = "en" }: ArtistsSectionProps) {
  const { artists } = getContent(locale);
  const artist = artists[0];

  return (
    <section
      id="artists"
      className="flex w-full flex-col items-start bg-[#2d1f14] px-6 py-[80px] md:px-16 xl:px-[120px]"
    >
      <div className="mx-auto flex min-h-[500px] w-full max-w-[1200px] flex-col items-stretch lg:flex-row lg:items-start">
        {/* Image */}
        <AnimatedSection
          variant="slide-right"
          delay={0.1}
          className="relative aspect-square w-full lg:w-auto lg:flex-1"
        >
          <Image
            src={artist.image}
            alt={artist.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 600px"
          />
        </AnimatedSection>

        {/* Bio panel */}
        <AnimatedSection
          variant="slide-left"
          delay={0.25}
          className="flex flex-1 self-stretch bg-[#231812]"
        >
          <div className="flex w-full flex-col gap-12 p-8 md:p-16">
            <h2 className="font-[family-name:var(--font-heading)] text-[40px] text-[#f5deb3] md:text-[48px]">
              {artist.name}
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
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default ArtistsSection;
