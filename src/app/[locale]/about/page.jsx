import React from "react";
import { Link } from "@/i18n/navigation";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { AiOutlineHome } from "react-icons/ai";
import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function AboutPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "AboutPage" });
  const isRtl = locale === "ar";

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[65vh] bg-white py-6 md:py-8"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-5">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs md:text-sm font-medium text-gray-500"
        >
          <Link
            href="/"
            className="flex-align-fix gap-1.5 hover:font-brand-green transition-colors"
          >
            <AiOutlineHome className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0 block translate-y-[-0.5px]" />
            <span>{t("home")}</span>
          </Link>
          {isRtl ? (
            <FiChevronLeft className="text-gray-400 shrink-0" />
          ) : (
            <FiChevronRight className="text-gray-400 shrink-0" />
          )}

          <span className="font-bold text-gray-900">{t("about")}</span>
        </nav>

        {/* Content Card */}
        <section className="bg-white rounded-xl border border-gray-200/90 shadow-2xs p-6 md:p-8">
          <p className="text-sm md:text-[15px] font-bold text-gray-800 leading-8 md:leading-9 text-start">
            {t("description")}
          </p>
        </section>
      </div>
    </main>
  );
}
