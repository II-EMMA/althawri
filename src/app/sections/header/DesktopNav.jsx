"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export default function DesktopNav() {
  const pathname = usePathname();
  const t = useTranslations("Header");

  const isActive = (path) =>
    pathname === path || pathname.startsWith(`${path}/`);

  return (
    <nav className="hidden lg:flex items-center gap-x-6">
      <Link
        href="/contact"
        className={`text-sm font-semibold transition-colors ${
          isActive("/contact")
            ? "py-2.5 px-5 bg-brand-green text-white rounded-full font-bold text-center"
            : "font-gray-1 hover:text-brand-green"
        }`}
      >
        {t("contactUs")}
      </Link>
      <Link
        href="/faq"
        className={`text-sm font-semibold transition-colors ${
          isActive("/faq")
            ? "py-2.5 px-5 bg-brand-green text-white rounded-full font-bold text-center"
            : "font-gray-1 hover:text-brand-green"
        }`}
      >
        {t("faq")}
      </Link>
      <Link
        href="/auctions"
        className={`text-sm font-semibold transition-colors ${
          isActive("/auctions")
            ? "py-2.5 px-5 bg-brand-green text-white rounded-full font-bold text-center"
            : "font-gray-1 hover:text-brand-green"
        }`}
      >
        {t("auctions")}
      </Link>
    </nav>
  );
}
