import React from "react";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { IoChevronBack } from "react-icons/io5";
import { AiOutlineHome } from "react-icons/ai";
import FaqInteractive from "@/app/components/FaqInteractive";

export default async function FAQPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isRtl = locale === "ar";
  const t = await getTranslations({ locale, namespace: "FAQ" });
  const messages = await getMessages({ locale });

  const faqMessages = messages?.FAQ || {};

  const categories = [
    { id: "register", label: t("categories.register") },
    { id: "customers", label: t("categories.customers") },
    { id: "packages", label: t("categories.packages") },
    { id: "auctions", label: t("categories.auctions") },
    { id: "vehicles", label: t("categories.vehicles") },
  ];

  const faqByCategory = Object.fromEntries(
    categories.map(({ id }) => {
      const sectionObj = faqMessages[id] || {};
      const questionIndices = Object.keys(sectionObj)
        .map((key) => {
          const match = /^q(\d+)$/.exec(key);
          return match ? Number(match[1]) : null;
        })
        .filter((num) => num !== null)
        .sort((a, b) => a - b);

      return [
        id,
        questionIndices.map((index) => ({
          q: t(`${id}.q${index}`),
          a: t(`${id}.a${index}`),
        })),
      ];
    }),
  );

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-gray-50/50 py-8 px-6 md:px-16"
    >
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 max-w-7xl mx-auto">
        <Link
          href="/"
          className="hover:text-brand-green transition-colors flex-align-fix gap-1"
        >
          <AiOutlineHome className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0 block translate-y-[-0.5px]" />
          <span>{t("home")}</span>
        </Link>
        <IoChevronBack className="text-xs text-gray-400" />
        <span className="text-gray-900 font-semibold">{t("title")}</span>
      </div>

      <FaqInteractive
        isRtl={isRtl}
        categories={categories}
        faqByCategory={faqByCategory}
        guideTitle={t("guideTitle")}
        guideText={t("guideText")}
      />
    </div>
  );
}
