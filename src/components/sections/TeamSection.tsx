import { getContent, type Locale } from "@/lib/content";
import AnimatedSection from "@/components/animations/AnimatedSection";
import DividerReveal from "@/components/animations/DividerReveal";

type TeamSectionProps = {
  locale?: Locale;
};

export function TeamSection({ locale = "en" }: TeamSectionProps) {
  const { about } = getContent(locale);
  const { owners } = about;

  return (
    <section className="bg-nearblack px-6 py-[100px] md:px-16 md:py-[120px] xl:px-[160px]">
      <div className="flex w-full items-center justify-center">
        <div className="flex w-full max-w-[1024px] flex-col items-start gap-[35px]">
          {/* Label */}
          <AnimatedSection variant="fade-up">
            <span className="font-[family-name:var(--font-body)] text-[14px] uppercase tracking-[2px] text-gold">
              {about.teamLabel}
            </span>
          </AnimatedSection>

          {/* Heading */}
          <AnimatedSection variant="fade-up" delay={0.1}>
            <h2 className="font-[family-name:var(--font-heading)] text-[36px] text-sand md:text-[48px]">
              {about.teamHeading}
            </h2>
          </AnimatedSection>

          {/* Owner bios */}
          <div className="grid w-full max-w-[1024px] grid-cols-1 gap-12">
            {owners.map((owner, index) => (
              <AnimatedSection
                key={owner.name}
                variant="fade-up"
                delay={0.15 + index * 0.1}
                className="flex flex-1 flex-col items-start gap-[35px]"
              >
                <div className="flex flex-col gap-[15px]">
                  <h3 className="font-[family-name:var(--font-heading)] text-[32px] text-sand">
                    {owner.name}
                  </h3>
                  <span className="font-[family-name:var(--font-body)] text-[14px] uppercase tracking-[2px] text-gold">
                    {owner.role}
                  </span>
                </div>
                <DividerReveal
                  className="h-[4px] w-[80px]"
                  style={{
                    background:
                      "linear-gradient(to right, #d4a574, transparent)",
                  }}
                />
                <div className="flex flex-col gap-5">
                  {owner.bio.map((paragraph, i) => (
                    <p
                      key={i}
                      className="font-[family-name:var(--font-body)] text-[16px] leading-[1.4] text-cream"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TeamSection;
