// import { notFound } from "next/navigation";
// import { CARDS_DATA } from "@/data/auctionsData";

// export default async function AuctionCarDetailPage({ params }) {
//   const { id } = await params;
//   const car = CARDS_DATA.find((item) => String(item.id) === String(id));

//   if (!car) {
//     notFound();
//   }

//   return <CarAuctionDetail car={car} />;
// }

// import { FilterProvider } from "@/context/FilterContext";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CARDS_DATA } from "@/data/auctionsData";
import CarAuctionDetail from "@/app/sections/details/CarAuctionDetail";
import CarAuctionDetailBottom from "@/app/sections/details/CarAuctionDetailBottom";
import SimilarVehicles from "@/app/sections/details/SimilarVehicles";

export function generateStaticParams() {
  const locales = ["ar", "en"];
  return locales.flatMap((locale) =>
    CARDS_DATA.map((car) => ({
      locale,
      id: String(car.id),
    })),
  );
}

async function CarDetailContent({ params }) {
  const { id } = await params;

  const car = CARDS_DATA.find((item) => String(item.id) === String(id));

  if (!car) {
    notFound();
  }

  // Filter 4 similar cars matching brand or category, excluding current car
  const similarCars = CARDS_DATA.filter(
    (item) => String(item.id) !== String(car.id),
  ).slice(0, 4);

  return (
    <main className="min-h-screen bg-gray-50 pt-4 md:px-8 px-4">
      {/* Top Header / Bid Box */}
      <CarAuctionDetail car={car} />

      {/* Specifications, Warning Notice & Bidders */}
      <CarAuctionDetailBottom car={car} bidders={car?.bidders ?? []} />
      <SimilarVehicles cars={similarCars} />
    </main>
  );
}

export default function AuctionCarDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-gray-50 pt-4 md:px-8 px-4">
          <CarAuctionDetail car={null} />
          <CarAuctionDetailBottom car={null} bidders={[]} />
          <SimilarVehicles cars={[]} />
        </main>
      }
    >
      <CarDetailContent params={params} />
    </Suspense>
  );
}
