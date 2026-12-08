"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  FiChevronRight,
  FiChevronLeft,
  FiStar,
  FiMinus,
  FiPlus,
  FiImage,
} from "react-icons/fi";
import { FaCar, FaMapMarkedAlt, FaTachometerAlt } from "react-icons/fa";
import { GiSteeringWheel } from "react-icons/gi";
import gsap from "gsap";
import CarImageLightbox from "./CarImageLightbox";
import Mojaz from "@/assets/icons/mojaz.png";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { AiOutlineHome } from "react-icons/ai";

export default function CarAuctionDetail({ car }) {
  const locale = useLocale();
  const isRtl = locale === "ar";
  const t = useTranslations("CarDetail");
  const tCars = useTranslations("Cars");
  const isUrgent = Boolean(car?.isEndingSoon || car?.urgent);

  const basePrice = Number(car?.currentPrice) || 0;
  const stepValue = Number(car?.minBid) || 500;
  const initialBids = Number(car?.bidsCount) || 0;

  const [currentPrice, setCurrentPrice] = useState(basePrice);
  const [bidsCount, setBidsCount] = useState(initialBids);
  const [bidAmount, setBidAmount] = useState(stepValue * 5);
  const [isFavorite, setIsFavorite] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bidFeedback, setBidFeedback] = useState("");
  const [isImageLoading, setIsImageLoading] = useState(true);

  const imageRef = useRef(null);

  useEffect(() => {
    setCurrentPrice(Number(car?.currentPrice) || 0);
    setBidsCount(Number(car?.bidsCount) || 0);
    setBidAmount((Number(car?.minBid) || 500) * 5);
  }, [car?.id, car?.currentPrice, car?.bidsCount, car?.minBid]);

  useEffect(() => {
    if (!car?.image) {
      setIsImageLoading(true);
      return;
    }

    const img = imageRef.current;
    if (img?.complete && img?.naturalWidth > 0) {
      setIsImageLoading(false);
      return;
    }

    setIsImageLoading(true);

    const frame = requestAnimationFrame(() => {
      const currentImg = imageRef.current;
      if (currentImg?.complete && currentImg?.naturalWidth > 0) {
        setIsImageLoading(false);
      }
    });

    const fallbackTimer = setTimeout(() => {
      setIsImageLoading(false);
    }, 1200);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(fallbackTimer);
    };
  }, [car?.image, selectedSlot]);

  const containerRef = useRef(null);
  const progressBarRef = useRef(null);
  const priceRef = useRef(null);

  const carTitle =
    car?.titleKey && tCars.has(car.titleKey)
      ? tCars(car.titleKey)
      : car?.model || "";
  const cityLabel =
    car?.cityKey && tCars.has(car.cityKey)
      ? tCars(car.cityKey)
      : car?.cityKey || "";
  const conditionLabel =
    car?.conditionKey && tCars.has(car.conditionKey)
      ? tCars(car.conditionKey)
      : car?.conditionKey || "";

  const vatRate = car?.vatRate ?? 0.15;
  const vatAmount = Number((bidAmount * vatRate).toFixed(2));
  const totalAmount = Number((currentPrice + bidAmount + vatAmount).toFixed(2));

  const formatCountdownText = (timeLeft) => {
    if (!timeLeft) return "";

    if (typeof timeLeft === "object" && timeLeft !== null) {
      const days = Number(timeLeft.days ?? 0);
      const dayUnit = isRtl
        ? days === 1
          ? "يوم"
          : "أيام"
        : days === 1
          ? "Day"
          : "Days";
      return `${days} ${dayUnit} ${timeLeft.clock ?? ""}`.trim();
    }

    if (typeof timeLeft === "string") {
      return timeLeft.replace(/\b(\d+)\s*D\b/i, (_, count) => {
        const num = Number(count);
        const dayUnit = isRtl
          ? num === 1
            ? "يوم"
            : "أيام"
          : num === 1
            ? "Day"
            : "Days";
        return `${num} ${dayUnit}`;
      });
    }

    return String(timeLeft);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gsap-stagger", {
        y: 10,
        duration: 0.35,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "transform",
      });

      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { width: "0%" },
          {
            width: `${car?.progressPercent ?? 95}%`,
            duration: 0.85,
            ease: "power2.out",
            delay: 0.15,
          },
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [car?.id, car?.progressPercent]);

  const animatePriceChange = () => {
    if (!priceRef.current) return;
    gsap.fromTo(
      priceRef.current,
      { scale: 1.08, color: "#16a34a" },
      { scale: 1, color: "", duration: 0.35, ease: "power2.out" },
    );
  };

  const handleDecreaseBid = () => {
    setBidAmount((prev) => Math.max(stepValue, prev - stepValue));
  };

  const handleIncreaseBid = () => {
    setBidAmount((prev) => prev + stepValue);
  };

  const handlePlaceBid = () => {
    setCurrentPrice((prev) => prev + bidAmount);
    setBidsCount((prev) => prev + 1);
    setBidFeedback(t("bidSuccess"));
    animatePriceChange();
  };

  const handleShare = async () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setBidFeedback(t("linkCopied"));
      } catch {
        setBidFeedback("");
      }
    }
  };

  const slots = car?.gallerySlots || [0, 1, 2, 3];

  const priceRows = [
    {
      key: "currentPrice",
      label: t("currentPrice"),
      value: currentPrice.toFixed(2),
      valueRef: priceRef,
      valueClass: "font-bold text-brand-purple",
      currencyClass: "font-gray-1 font-bold",
      rowClass: "",
    },
    {
      key: "bidIncrement",
      label: t("bidIncrement"),
      value: stepValue.toFixed(2),
      valueClass: "font-bold text-brand-purple",
      currencyClass: "font-gray-1 font-bold",
      rowClass: "",
    },
    {
      key: "vatAmount",
      label: t("vatAmount"),
      value: vatAmount.toFixed(2),
      valueClass: "font-bold text-brand-purple",
      currencyClass: "font-gray-1 font-bold",
      rowClass: "",
    },
    {
      key: "total",
      label: t("total"),
      value: totalAmount.toFixed(2),
      valueClass: "font-extrabold text-brand-purple",
      currencyClass: "font-gray-1 font-semibold",
      rowClass: "pt-1",
    },
  ];

  const vehicleSpecs = [
    {
      key: "model",
      label: t("model"),
      value: car?.model,
      renderIcon: () => <FaCar className="text-2xl text-gray-800 shrink-0" />,
    },
    {
      key: "condition",
      label: t("condition"),
      value: conditionLabel,
      renderIcon: () => (
        <GiSteeringWheel className="text-2xl text-gray-800 shrink-0" />
      ),
    },
    {
      key: "company",
      label: t("company"),
      value: t(car?.companyNameKey || "sevenCar"),
      renderIcon: () => (
        <span className="w-7 h-7 rounded bg-red-600 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
          7
        </span>
      ),
    },
    {
      key: "kilometers",
      label: t("kilometers"),
      value: car?.kilometers,
      renderIcon: () => (
        <FaTachometerAlt className="text-2xl text-gray-800 shrink-0" />
      ),
    },
  ];

  return (
    <section
      ref={containerRef}
      dir={isRtl ? "rtl" : "ltr"}
      className="max-w-7xl mx-auto pb-6 text-gray-900"
    >
      <nav className="gsap-stagger flex items-center justify-start gap-1.5 text-sm text-gray-600 mb-3 py-4">
        <Link
          href="/"
          className="hover:text-brand-green transition-colors flex-align-fix gap-1"
        >
          <AiOutlineHome className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0 block translate-y-[-0.5px]" />
          <span>{t("home")}</span>
        </Link>
        {isRtl ? (
          <FiChevronLeft className="text-gray-400 shrink-0" />
        ) : (
          <FiChevronRight className="text-gray-400 shrink-0" />
        )}
        <Link
          href="/auctions"
          className="hover:text-brand-green transition-colors font-medium"
        >
          {t("auctions")}
        </Link>
        {isRtl ? (
          <FiChevronLeft className="text-gray-400 shrink-0" />
        ) : (
          <FiChevronRight className="text-gray-400 shrink-0" />
        )}
        <span className="font-bold text-gray-950">{carTitle}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="gsap-stagger lg:col-span-6 flex flex-col gap-3">
          <div
            onClick={() => {
              if (!car?.image) return;
              setSelectedSlot(null);
              setLightboxOpen(true);
            }}
            className="group relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-gray-200 bg-gray-100 cursor-pointer shadow-xs"
          >
            {(isImageLoading || !car?.image) && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-100">
                <div className="flex items-center">
                  <span className="w-5 aspect-square rounded-full bg-[#fe2c55] loader-dot-clockwise" />
                  <span className="w-5 aspect-square rounded-full bg-[#25f4ee] mix-blend-darken -ml-1.25 loader-dot-counter" />
                </div>
              </div>
            )}

            {car?.image && (
              <Image
                ref={imageRef}
                src={car.image}
                alt={carTitle || "Car"}
                fill
                onLoadStart={() => {
                  if (
                    !imageRef.current?.complete ||
                    imageRef.current?.naturalWidth === 0
                  ) {
                    setIsImageLoading(true);
                  }
                }}
                onLoad={() => setIsImageLoading(false)}
                onError={() => setIsImageLoading(false)}
                className={`object-cover transition-all duration-500 group-hover:scale-[1.03] ${
                  isImageLoading ? "opacity-0" : "opacity-100"
                }`}
                sizes="(max-width: 1024px) 100vw, 600px"
                priority
              />
            )}

            {cityLabel && (
              <span className="absolute top-3 start-3 z-20 bg-brand-purple text-white text-[11px] font-bold px-3 py-1 rounded-md shadow-xs">
                {cityLabel}
              </span>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (!car?.image) return;
                setSelectedSlot(null);
                setLightboxOpen(true);
              }}
              aria-label="Open image gallery"
              className="absolute top-1/2 -translate-y-1/2 end-3 z-20 w-8 h-8 rounded-full bg-white/90 text-gray-900 flex items-center justify-center shadow-sm transition-transform group-hover:scale-105 cursor-pointer"
            >
              {isRtl ? <FiChevronLeft /> : <FiChevronRight />}
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            {slots.map((slotIndex) => {
              const isSelected = selectedSlot === slotIndex;
              return (
                <button
                  key={slotIndex}
                  type="button"
                  onClick={() => setSelectedSlot(slotIndex)}
                  className={`aspect-[16/10] rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                    isSelected
                      ? "border-brand-green bg-brand-green/5 text-brand-green"
                      : "border-gray-300 bg-gray-50/80 hover:border-brand-green/60 text-gray-500"
                  }`}
                >
                  <FiImage className="text-base" />
                  <span className="text-[10px] font-semibold">
                    {t("imageBox")} {slotIndex + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="gsap-stagger flex items-center gap-3">
            <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full bg-brand-purple rounded-full"
                style={{ width: `${car?.progressPercent ?? 95}%` }}
              />
            </div>
            <span className="text-xs font-bold text-gray-950 shrink-0">
              %{car?.progressPercent ?? 95}
            </span>
          </div>

          <div className="gsap-stagger flex justify-between items-center space-y-1.5 text-start">
            <p
              className={`mt-1.75 text-xs sm:text-sm font-bold ${isUrgent ? "font-brand-red" : "font-brand-purple"}`}
            >
              {t("auctionEndsIn")}{" "}
              <span
                className={`font-bold ${isUrgent ? "font-brand-red" : "font-brand-purple"}`}
              >
                {formatCountdownText(car?.timeLeft)}
              </span>
            </p>
            <p className="text-xs sm:text-sm font-bold flex items-center gap-x-1">
              <span className="font-brand-red">{t("bidsCountLabel")} :</span>
              <span className="font-brand-green">
                {bidsCount} {t("bidsUnit")}
              </span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start pt-1">
            <div className="gsap-stagger sm:col-span-6 flex flex-col gap-3 text-gray-900">
              <h1 className="text-lg sm:text-xl font-bold text-gray-950">
                {carTitle}
              </h1>

              <div className="space-y-7 mt-6.5 lg:text-sm text-base border-b border-gray-200 pb-3.5">
                {priceRows.map((row) => (
                  <div
                    key={row.key}
                    className={`flex items-center gap-1.5 ${row.rowClass}`}
                  >
                    <span className="text-gray-950 font-semibold">
                      {row.label} :
                    </span>
                    <span ref={row.valueRef} className={row.valueClass}>
                      {row.value}
                    </span>
                    <span className={row.currencyClass}>{t("currency")}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-4 mt-1 py-2">
                <button
                  type="button"
                  onClick={handleIncreaseBid}
                  aria-label="Increase bid"
                  className="w-14 h-9.5 rounded-md bg-gray-100 hover:bg-gray-200 font-brand-green border border-brand-green flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiPlus className="text-sm" />
                </button>

                <span className="font-bold text-sm text-gray-950 select-none bg-white border border-gray-300 w-full rounded-lg text-center py-2.5">
                  {bidAmount}
                </span>
                <button
                  type="button"
                  onClick={handleDecreaseBid}
                  aria-label="Decrease bid"
                  className="w-14 h-9.5 rounded-md bg-gray-100 hover:bg-gray-200 font-brand-purple border border-brand-purple flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiMinus className="text-sm" />
                </button>
              </div>

              <button
                type="button"
                onClick={handlePlaceBid}
                className="w-full py-2.5 px-4 rounded-lg bg-brand-secondary-purple hover:opacity-95 text-white font-bold text-sm shadow-sm transition-all active:scale-[0.99] cursor-pointer"
              >
                {t("bidNow")}
              </button>

              {bidFeedback && (
                <p className="text-xs font-semibold text-brand-green text-center">
                  {bidFeedback}
                </p>
              )}
            </div>

            <aside className="gsap-stagger sm:col-span-6 flex flex-col gap-4 text-gray-900">
              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsFavorite((prev) => !prev)}
                  aria-label={t("favorite")}
                  className={`p-2 rounded-lg  transition-colors cursor-pointer ${
                    isFavorite
                      ? " bg-brand-green/10 text-brand-green"
                      : " text-gray-800 hover:text-brand-green"
                  }`}
                >
                  <FiStar className="text-2xl" />
                </button>
                <Link
                  href="/contact"
                  aria-label={t("report")}
                  className="p-2 rounded-lg  text-gray-800 hover:text-brand-green transition-colors"
                >
                  <TfiHeadphoneAlt className="text-2xl" />
                </Link>
              </div>

              <div className="space-y-3.5 border-b border-gray-200 pb-4">
                {vehicleSpecs.map((spec) => (
                  <div key={spec.key} className="flex items-center gap-2 ">
                    {spec.renderIcon()}
                    <div>
                      <p className="text-xs font-gray-1 font-medium">
                        {spec.label}
                      </p>
                      <p className="text-sm font-bold text-gray-950">
                        {spec.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-brand-purple hover:bg-brand-purple/5 transition-colors cursor-pointer bg-brand-secondary-purple/15"
              >
                <span className="text-xs sm:text-sm font-bold font-brand-purple">
                  {t("buyMojazReport")}
                </span>
                <Image src={Mojaz} alt="Mojaz" width={38} height={38} />
              </button>

              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <FaMapMarkedAlt className="text-3xl text-gray-800 mt-0.5 shrink-0" />
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-gray-950">
                      {t("inspection")}
                    </p>
                    <p className="text-xs font-gray-1 font-medium leading-relaxed">
                      {t("inspectionNote")}
                    </p>
                    <p className="text-xs font-bold text-gray-950">
                      {t("cityLabel")} : {cityLabel}
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <CarImageLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        image={car?.image}
        title={carTitle}
      />
    </section>
  );
}
