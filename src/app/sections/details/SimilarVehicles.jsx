import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import CarCard from "@/app/components/CarCard";
import Link from "next/link";
import GreenUnderLineText from "@/app/components/GreenUnderLineText";

export default async function SimilarVehicles({ cars = [], locale }) {
  const resolvedLocale =
    locale && routing.locales.includes(locale) ? locale : routing.defaultLocale;
  const isRtl = resolvedLocale === "ar";

  setRequestLocale(resolvedLocale);
  const t = await getTranslations({
    locale: resolvedLocale,
    namespace: "SimilarVehicles",
  });

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="max-w-7xl mx-auto px-4 md:px-8 pt-4 pb-12 space-y-6"
    >
      <div className="flex items-center justify-between gap-4">
        <GreenUnderLineText>{t("title")}</GreenUnderLineText>

        {cars.length > 0 && (
          <Link
            href="/auctions"
            scroll={true}
            className="bg-brand-green hover:opacity-90 text-white font-bold text-xs md:text-sm px-6 py-2 rounded-lg shadow-2xs transition-all cursor-pointer shrink-0 inline-flex items-center justify-center leading-none"
          >
            {t("more")}
          </Link>
        )}
      </div>

      {cars.length === 0 ? (
        <p className="text-base font-gray-1 py-4">{t("noCars")}</p>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-3 sm:grid-cols-2 gap-4 bg-white py-5 rounded-xl border border-t-0 border-gray-100">
          {cars.slice(0, 4).map((car) => (
            <CarCard key={car.id} car={car} variant="sidebar" />
          ))}
        </div>
      )}
    </section>
  );
}
