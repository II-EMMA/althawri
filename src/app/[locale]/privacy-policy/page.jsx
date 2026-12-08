import React from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { AiOutlineHome } from "react-icons/ai";
import { introKeys, sections } from "@/data/PrivacyPolicy";

export default async function PrivacyPolicyPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isRtl = locale === "ar";
  const t = await getTranslations({ locale, namespace: "PrivacyPolicyPage" });

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-gray-50/50 py-6 md:py-8"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-5">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs md:text-sm font-medium text-gray-500"
        >
          <Link
            href="/"
            className="hover:text-brand-green transition-colors flex-align-fix gap-1.5"
          >
            <AiOutlineHome className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0 block translate-y-[-0.5px]" />
            <span>{t("home")}</span>
          </Link>

          {isRtl ? (
            <FiChevronLeft className="text-gray-400 shrink-0" />
          ) : (
            <FiChevronRight className="text-gray-400 shrink-0" />
          )}

          <span className="font-bold text-gray-900">{t("title")}</span>
        </nav>

        <section className="bg-white rounded-xl border border-gray-200/80 shadow-2xs p-6 md:p-10 space-y-6 text-gray-800 text-xs md:text-sm leading-relaxed text-justify">
          <div className="space-y-4">
            {introKeys.map((key) => (
              <p key={key}>{t(key)}</p>
            ))}
          </div>

          {sections.map((section) => (
            <div key={section.key} className={section.spacingClass}>
              <h2 className="font-bold text-gray-900 text-sm md:text-base">
                {t(section.titleKey)}
              </h2>

              {section.paragraphs?.map((pKey) => (
                <p key={pKey}>{t(pKey)}</p>
              ))}

              {section.bullets && (
                <ul className="list-disc ps-5 space-y-1 text-gray-700">
                  {section.bullets.map((bKey) => (
                    <li key={bKey}>{t(bKey)}</li>
                  ))}
                </ul>
              )}

              {section.extraParagraphsAfterFirstList?.map((pKey) => (
                <p key={pKey}>{t(pKey)}</p>
              ))}

              {section.secondBullets && (
                <ul className="list-disc ps-5 space-y-1 text-gray-700">
                  {section.secondBullets.map((bKey) => (
                    <li key={bKey}>{t(bKey)}</li>
                  ))}
                </ul>
              )}

              {section.trailingParagraphs?.map((pKey) => (
                <p key={pKey}>{t(pKey)}</p>
              ))}
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
