import { MapPin, Mail, Phone } from "lucide-react";
import ContactForm from "../ContactForm";
import { getContent, type Locale } from "@/lib/content";
import AnimatedSection from "../animations/AnimatedSection";
import { StaggerContainer, StaggerItem } from "../animations/StaggerChildren";

const iconMap = {
  MapPin,
  Mail,
  Phone,
} as const;

type ContactSectionProps = {
  locale?: Locale;
};

export function ContactSection({ locale = "en" }: ContactSectionProps) {
  const { contact } = getContent(locale);

  return (
    <section
      id="contact"
      className="w-full bg-copper px-6 py-[100px] md:px-16"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-16 lg:flex-row lg:px-16">
        {/* Info column */}
        <AnimatedSection variant="slide-right" className="flex flex-1 flex-col">
          <StaggerContainer staggerDelay={0.1} className="flex flex-col gap-10">
            {/* Label */}
            <StaggerItem>
              <span className="font-[family-name:var(--font-body)] text-[length:var(--text-label)] tracking-[0.125em] text-warmtan">
                {contact.sectionLabel}
              </span>
            </StaggerItem>

            {/* Heading */}
            <StaggerItem>
              <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] text-ivory">
                {contact.heading}
              </h2>
            </StaggerItem>

            {/* Description */}
            <StaggerItem>
              <p className="max-w-[522px] font-[family-name:var(--font-body)] text-[length:var(--text-body)] font-medium leading-[1.6] text-cream">
                {contact.description}
              </p>
            </StaggerItem>

            {/* Contact details */}
            <StaggerItem>
              <div className="flex flex-col gap-6 pt-4">
                {contact.details.map((detail) => {
                  const Icon = iconMap[detail.icon];
                  return (
                    <div key={detail.label} className="flex items-start gap-4">
                      <div className="flex w-6 shrink-0 justify-center pt-[2px]">
                        <Icon className="h-5 w-5 text-gold" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-[family-name:var(--font-body)] text-[12px] font-semibold uppercase tracking-wider text-sand">
                          {detail.label}
                        </span>
                        <span className="font-[family-name:var(--font-body)] text-[16px] leading-[1.6] text-ivory">
                          {detail.value}
                        </span>
                        {detail.subValue && (
                          <span className="font-[family-name:var(--font-body)] text-[12px] leading-[1.6] text-ivory">
                            {detail.subValue}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </StaggerItem>
          </StaggerContainer>
        </AnimatedSection>

        {/* Form column */}
        <AnimatedSection variant="slide-left" delay={0.2} className="w-full max-w-[500px] lg:flex-1">
          <ContactForm locale={locale} />
        </AnimatedSection>
      </div>
    </section>
  );
}

export default ContactSection;
