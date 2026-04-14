import Image from "next/image";
import { getContent, type Locale } from "@/lib/content";
import AnimatedSection from "../animations/AnimatedSection";

type FooterProps = {
  locale?: Locale;
};

export function Footer({ locale = "en" }: FooterProps) {
  const { footer } = getContent(locale);

  return (
    <AnimatedSection variant="fade-in" duration={0.8} as="div" viewportAmount={0.1}>
      <footer className="w-full border-t border-[#1a1a1a] bg-[#1a110a] px-6 py-[64px] md:px-16 xl:px-[120px]">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-12">
          {/* Logo + description */}
          <div className="flex max-w-[456px] flex-col gap-4">
            <div className="relative h-[63px] w-[155px]">
              <Image
                src="/images/nolo-sound-logo.png"
                alt="Nolo Sound"
                fill
                className="object-contain"
                sizes="155px"
              />
            </div>
            <p className="max-w-[400px] font-[family-name:var(--font-body)] text-[16px] leading-[1.5] text-cream">
              {footer.description}
            </p>
          </div>

          {/* Divider */}
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(to right, transparent, #d4a574 58%, transparent)",
            }}
          />

          {/* Bottom row */}
          <div className="flex w-full items-center justify-start">
            <span className="font-[family-name:var(--font-body)] text-[12px] text-warmtan">
              {footer.copyright}
            </span>
          </div>
        </div>
      </footer>
    </AnimatedSection>
  );
}

export default Footer;
