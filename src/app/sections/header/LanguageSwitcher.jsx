"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import WorldIcon from "@/assets/icons/world-icon.png";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  const targetLocale = locale === "en" ? "ar" : "en";
  const localeLabel = locale === "en" ? "عربي" : "En";

  return (
    <Link
      href={pathname}
      locale={targetLocale}
      className="inline-flex items-center gap-1.5 h-6 cursor-pointer"
    >
      <Image
        src={WorldIcon}
        width={20}
        height={20}
        alt="World Icon"
        className="w-5 h-5 object-contain shrink-0 block"
      />
      <span className="inline-block text-gray-1 text-base font-medium leading-none translate-y-[1.5px]">
        {localeLabel}
      </span>
    </Link>
  );
}
