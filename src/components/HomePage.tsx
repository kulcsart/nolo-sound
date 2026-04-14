import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ArtistsSection } from "@/components/sections/ArtistsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";
import type { Locale } from "@/lib/content";

type HomePageProps = {
  locale?: Locale;
};

export function HomePage({ locale = "en" }: HomePageProps) {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden">
      <Nav locale={locale} />
      <HeroSection locale={locale} />
      <AboutSection locale={locale} />
      <ArtistsSection locale={locale} />
      <TeamSection locale={locale} />
      <ContactSection locale={locale} />
      <Footer locale={locale} />
    </main>
  );
}
