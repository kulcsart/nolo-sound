import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ArtistsSection } from "@/components/sections/ArtistsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden">
      <Nav />
      <HeroSection />
      <AboutSection />
      <ArtistsSection />
      <TeamSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
