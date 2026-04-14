import Image from "next/image";
import { getContent, type Locale } from "@/lib/content";
import ParallaxHero from "../animations/ParallaxHero";
import AnimatedSection from "../animations/AnimatedSection";
import TextReveal, { RevealLine } from "../animations/TextReveal";
import DividerReveal from "../animations/DividerReveal";

type HeroSectionProps = {
  locale?: Locale;
};

export function HeroSection({ locale = "en" }: HeroSectionProps) {
  const { hero } = getContent(locale);

  return (
    <ParallaxHero
      className="relative flex w-full flex-col items-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 47% 23%, #7a5c38 0%, #2e1f14 38%, #0c0804 88%)",
      }}
    >
      <div
        className="relative flex w-full flex-col"
        style={{ minHeight: "100dvh" }}
      >
        {/* Front gradient overlay — right side, decorative */}
        <div
          className="pointer-events-none absolute right-0 top-[34px] hidden h-[541px] w-[586px] md:block"
          aria-hidden
        >
          <div
            className="mix-blend-color-dodge absolute left-0 top-[79px] h-[581px] w-[573px] rounded-full"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(122, 92, 56, 0.3), transparent 70%)",
            }}
          />
          <div
            className="mix-blend-color-dodge absolute left-[147px] top-0 h-[541px] w-[440px] rounded-full"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(184, 147, 90, 0.2), transparent 70%)",
            }}
          />
        </div>

        {/* Teaser content */}
        <div className="flex flex-1 flex-col items-center justify-center gap-8 px-6 pb-16">
          {/* Logo disc */}
          <AnimatedSection variant="scale-in" delay={0.2} duration={0.8}>
            <div className="relative h-[164px] w-[156px]">
              <Image
                src="/images/nolo-sound-logo-disc.png"
                alt="Nolo Sound disc logo"
                fill
                className="object-contain"
                sizes="156px"
                priority
              />
            </div>
          </AnimatedSection>

          {/* Headline */}
          <TextReveal delay={0.4} className="flex flex-col items-center gap-1">
            {hero.fullHeadline ? (
              <RevealLine>
                <h1 className="text-center font-[family-name:var(--font-heading)] text-[length:var(--text-hero)] text-cream">
                  {hero.fullHeadline}
                </h1>
              </RevealLine>
            ) : (
              <>
                <RevealLine>
                  <h1 className="font-[family-name:var(--font-heading)] text-[length:var(--text-hero)] text-cream">
                    {hero.headline.line1}
                  </h1>
                </RevealLine>
                <RevealLine>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-hero)] font-light italic text-gold">
                      {hero.headline.line2_italic}
                    </span>
                    <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-hero)] text-cream">
                      {hero.headline.line2_normal}
                    </span>
                    <span className="font-[family-name:var(--font-heading)] text-[length:var(--text-hero)] font-medium text-goldshimmer">
                      {hero.headline.line2_bold}
                    </span>
                  </div>
                </RevealLine>
              </>
            )}
          </TextReveal>

          {/* Divider */}
          <DividerReveal
            delay={0.9}
            className="h-px w-[216px]"
            style={{
              background:
                "linear-gradient(to right, transparent, #d4a574 58%, transparent)",
            }}
          />

          {/* Tagline */}
          <AnimatedSection variant="fade-up" delay={1.1} duration={0.7}>
            <div className="flex flex-col items-center gap-1">
              {hero.tagline.map((line) => (
                <p
                  key={line}
                  className="text-center font-[family-name:var(--font-body)] text-[length:var(--text-subtitle)] font-medium tracking-[0.125em] leading-[1.92] text-cream"
                >
                  {line}
                </p>
              ))}
            </div>
          </AnimatedSection>

          {/* Scroll indicator */}
          <AnimatedSection variant="fade-in" delay={1.4} duration={0.8}>
            <div className="absolute bottom-[40px] left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
              <span className="font-[family-name:var(--font-body)] text-[10px] uppercase tracking-[2px] text-[#f5deb3]">
                {hero.scrollLabel}
              </span>
              <div className="h-[40px] w-px bg-gradient-to-b from-[#d4a574] to-[#1d1a11]" />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </ParallaxHero>
  );
}

export default HeroSection;
