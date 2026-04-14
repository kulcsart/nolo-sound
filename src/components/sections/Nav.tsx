"use client";

import Image from "next/image";
import { getContent, type Locale } from "@/lib/content";

type NavProps = {
  locale?: Locale;
};

export function Nav({ locale = "en" }: NavProps) {
  const { nav } = getContent(locale);

  return (
    <nav className="absolute left-0 right-0 top-[28px] z-50 mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 md:px-[48px] lg:left-[120px] lg:right-auto lg:w-[1200px]">
      {/* Logo */}
      <a href="#" className="relative block h-[63px] w-[155px] shrink-0">
        <Image
          src="/images/nolo-sound-logo.png"
          alt="Nolo Sound"
          fill
          className="object-contain"
          sizes="155px"
          priority
        />
      </a>

      {/* Language switcher */}
      <div className="flex items-center gap-2 opacity-80">
        {nav.languages.map((lang, i) => {
          const langLocale = lang.toLowerCase() as Locale;
          const isActive = locale === langLocale;
          const href = langLocale === "en" ? "/" : `/${langLocale}`;

          return (
            <span key={lang} className="flex items-center gap-2">
              {i > 0 && (
                <span className="font-[family-name:var(--font-body)] text-[length:var(--text-subtitle)] text-ivory">
                  /
                </span>
              )}
              <a
                href={href}
                className={`cursor-pointer font-[family-name:var(--font-body)] text-[length:var(--text-subtitle)] tracking-wider transition-colors hover:text-gold ${
                  isActive ? "text-ivory" : "text-bronze"
                }`}
              >
                {lang}
              </a>
            </span>
          );
        })}
      </div>
    </nav>
  );
}

export default Nav;
