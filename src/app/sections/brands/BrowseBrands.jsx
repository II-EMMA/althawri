import { getTranslations } from "next-intl/server";
import BrandCard from "@/app/components/BrandCard";
import { brands } from "@/data/Brands";

export default async function BrowseBrands() {
  const t = await getTranslations("Brands");

  return (
    <section className="my-8 max-w-7xl mx-auto py-14 bg-white">
      {/* Title Div with green underline */}
      <div className="flex justify-end mb-10 px-10">
        <h2 className="text-xl font-bold text-gray-800 pb-2 border-b-2 border-brand-green inline-block">
          {t("title")}
        </h2>
      </div>

      {/* Logos Grid Div */}
      <div className="px-2 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-4 items-center">
        {brands.map((brand, index) => (
          <BrandCard key={index} brand={brand} />
        ))}
      </div>
    </section>
  );
}
