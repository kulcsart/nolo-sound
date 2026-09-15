"use client";

import Image from "next/image";
import type { Locale } from "@/lib/content";

type NavProps = {
  locale?: Locale;
};

export function Nav({ locale = "en" }: NavProps) {
  return (
    <nav className="absolute left-0 right-0 top-[28px] z-50 mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 md:px-[48px] lg:left-[120px] lg:right-auto lg:w-[1200px]">
      {/* Logo */}
      <a href={locale === "hu" ? "/hu" : "/"} className="relative block h-[63px] w-[155px] shrink-0">
        <Image
          src="/images/nolo-sound-logo.png"
          alt="Nolo Sound"
          fill
          className="object-contain"
          sizes="155px"
          priority
        />
      </a>

      <div aria-hidden className="h-px w-[155px]" />
    </nav>
  );
}

export default Nav;
