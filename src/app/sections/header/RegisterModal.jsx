"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { FiX, FiChevronDown, FiUser, FiCreditCard } from "react-icons/fi";
import CampanyLogo from "@/assets/images/white-logo.svg";
import gsap from "gsap";
import { COUNTRIES } from "@/data/Countries";
import VerifyOtpModal from "./VerifyOtpModal";

function CountryFlagSvg({ code }) {
  switch (code) {
    case "+966":
      return (
        <svg
          viewBox="0 0 24 16"
          className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-2xs"
        >
          <rect width="24" height="16" fill="#165B33" />
          <path
            d="M5 10.5h14M16 7.5l1.2 1-1.2 1"
            stroke="#fff"
            strokeWidth="1.1"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );
    case "+20":
      return (
        <svg
          viewBox="0 0 24 16"
          className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-2xs"
        >
          <rect width="24" height="5.33" y="0" fill="#CE1126" />
          <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
          <rect width="24" height="5.33" y="10.67" fill="#000000" />
          <circle cx="12" cy="8" r="1.5" fill="#C09300" />
        </svg>
      );
    case "+93":
      return (
        <svg
          viewBox="0 0 24 16"
          className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-2xs"
        >
          <rect width="8" height="16" x="0" fill="#111111" />
          <rect width="8" height="16" x="8" fill="#B5121B" />
          <rect width="8" height="16" x="16" fill="#007A3D" />
          <circle
            cx="12"
            cy="8"
            r="2.2"
            stroke="#FFFFFF"
            strokeWidth="0.9"
            fill="none"
          />
        </svg>
      );
    case "+355":
      return (
        <svg
          viewBox="0 0 24 16"
          className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-2xs"
        >
          <rect width="24" height="16" fill="#E41E20" />
          <path d="M8 9.5L12 5l4 4.5-4 2z" fill="#111111" />
        </svg>
      );
    case "+213":
      return (
        <svg
          viewBox="0 0 24 16"
          className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-2xs"
        >
          <rect width="12" height="16" x="0" fill="#006233" />
          <rect width="12" height="16" x="12" fill="#FFFFFF" />
          <circle
            cx="12.5"
            cy="8"
            r="3"
            stroke="#D21034"
            strokeWidth="1.2"
            fill="none"
          />
        </svg>
      );
    case "+971":
      return (
        <svg
          viewBox="0 0 24 16"
          className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-2xs"
        >
          <rect width="18" height="5.33" x="6" y="0" fill="#00732F" />
          <rect width="18" height="5.34" x="6" y="5.33" fill="#FFFFFF" />
          <rect width="18" height="5.33" x="6" y="10.67" fill="#000000" />
          <rect width="6" height="16" x="0" y="0" fill="#FF0000" />
        </svg>
      );
    case "+965":
      return (
        <svg
          viewBox="0 0 24 16"
          className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-2xs"
        >
          <rect width="24" height="5.33" y="0" fill="#007A3D" />
          <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
          <rect width="24" height="5.33" y="10.67" fill="#CE1126" />
          <polygon points="0,0 7,5.33 7,10.67 0,16" fill="#000000" />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 24 16"
          className="w-5 h-3.5 rounded-[2px] shrink-0 shadow-2xs"
        >
          <rect width="24" height="16" fill="#165B33" />
          <circle cx="12" cy="8" r="3" fill="#FFFFFF" />
        </svg>
      );
  }
}

export default function RegisterModal({
  isOpen,
  onClose,
  onOpenLogin,
  onReopen,
}) {
  const locale = useLocale();
  const isRtl = locale === "ar";
  const t = useTranslations("RegisterModal");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [otpOpen, setOtpOpen] = useState(false);
  const [registeredPhone, setRegisteredPhone] = useState("");

  const [errors, setErrors] = useState({
    fullName: "",
    phone: "",
    idNumber: "",
    agreed: "",
  });

  const backdropRef = useRef(null);
  const modalRef = useRef(null);
  const dropdownRef = useRef(null);
  const isClosingRef = useRef(false);

  const isRegisterVisible = isOpen || showRegister;

  useEffect(() => {
    if (isOpen) {
      setShowRegister(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isRegisterVisible) return;
    isClosingRef.current = false;
    setErrors({ fullName: "", phone: "", idNumber: "", agreed: "" });
    setDropdownOpen(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (backdropRef.current && modalRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: "power2.out" },
      );
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, scale: 0.98, y: -36 },
        { opacity: 1, scale: 1, y: 0, duration: 0.32, ease: "power2.out" },
      );
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isRegisterVisible]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  const finishClose = () => {
    isClosingRef.current = false;
    setShowRegister(false);
    if (onClose) onClose();
  };

  const handleClose = () => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    setDropdownOpen(false);

    if (backdropRef.current && modalRef.current) {
      gsap.to(modalRef.current, {
        opacity: 0,
        scale: 0.98,
        y: -36,
        duration: 0.22,
        ease: "power2.in",
      });
      gsap.to(backdropRef.current, {
        opacity: 0,
        duration: 0.22,
        ease: "power2.in",
        onComplete: finishClose,
      });
    } else {
      finishClose();
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, "");
    const cleanedId = idNumber.trim();

    const newErrors = { fullName: "", phone: "", idNumber: "", agreed: "" };
    let hasError = false;

    if (!fullName.trim() || fullName.trim().length < 6) {
      newErrors.fullName = t("invalidName");
      hasError = true;
    }
    if (!cleanedPhone || cleanedPhone.length < 7) {
      newErrors.phone = t("invalidPhone");
      hasError = true;
    }
    if (!cleanedId || cleanedId.length !== 10) {
      newErrors.idNumber = t("invalidId");
      hasError = true;
    }
    if (!agreed) {
      newErrors.agreed = t("acceptTermsError");
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    setErrors({ fullName: "", phone: "", idNumber: "", agreed: "" });
    setRegisteredPhone(phone);
    setShowRegister(false);
    if (onClose) onClose();
    setOtpOpen(true);
  };

  const activeErrorsList = Object.values(errors).filter(Boolean);

  return (
    <>
      {isRegisterVisible && (
        <div
          ref={backdropRef}
          onClick={handleClose}
          dir={isRtl ? "rtl" : "ltr"}
          className="fixed inset-0 z-[100] bg-black/45 flex items-center justify-center p-4"
        >
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-4xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[350px]"
          >
            {/* 1st Div in DOM -> Right side in RTL: Purple Brand Panel */}
            <div
              style={{
                background:
                  "linear-gradient(135deg, rgba(78, 70, 128, 0.72) 0%, rgba(102, 93, 154, 0.68) 100%)",
              }}
              className="md:col-span-5 md:order-1 order-2 text-white p-8 flex flex-col items-center justify-center text-center gap-6"
            >
              <div className="flex flex-col items-center gap-2">
                <Image
                  src={CampanyLogo}
                  alt="company logo"
                  className="h-14 w-auto object-contain"
                />
              </div>

              <div className="space-y-3 w-full max-w-[200px]">
                <p className="text-xs font-semibold text-white/95">
                  {t("haveAccount")}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    if (onOpenLogin) onOpenLogin();
                  }}
                  className="w-full bg-white hover:bg-gray-100 text-gray-800 font-bold text-xs py-2.5 px-6 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  {t("loginNow")}
                </button>
              </div>
            </div>

            {/* 2nd Div in DOM -> Left side in RTL: White Register Form */}
            <div className="md:col-span-7 md:order-2 order-1 p-6 sm:p-8 flex flex-col justify-between bg-white relative">
              {/* Top Bar: Modal Title & Close Button */}
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-gray-800">
                  {t("modalTitle")}
                </h2>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close"
                  className="text-gray-500 hover:text-gray-800 transition-colors p-1 cursor-pointer"
                >
                  <FiX className="text-xl" />
                </button>
              </div>

              {/* Center Form Content */}
              <form
                onSubmit={handleSubmit}
                className="my-auto py-4 flex flex-col items-center text-center max-w-lg w-full mx-auto"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {t("welcome")}
                </h3>
                <p className="text-xs text-gray-500 mb-6">{t("subtitle")}</p>

                {/* Error Summary Box */}
                {activeErrorsList.length > 0 && (
                  <div className="w-full bg-[#fde8ec] border border-[#fbcdd5] rounded-xl p-3.5 mb-5 text-start">
                    <ul className="list-disc list-inside space-y-1 text-xs text-[#ce2c4b] font-medium">
                      {activeErrorsList.map((err, idx) => (
                        <li key={idx}>{err}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Row 1: Full Name & Phone Input */}
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
                  {/* Full Name */}
                  <div className="w-full flex flex-col text-start">
                    <div
                      className={`w-full flex items-center border rounded-lg bg-white transition-colors px-3 py-2.5 gap-2 ${
                        errors.fullName
                          ? "border-red-400 bg-red-50/20"
                          : "border-gray-200 focus-within:border-brand-green"
                      }`}
                    >
                      <FiUser className="text-gray-400 text-sm shrink-0" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName)
                            setErrors((prev) => ({ ...prev, fullName: "" }));
                        }}
                        placeholder={t("fullNamePlaceholder")}
                        className={`flex-1 min-w-0 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none text-start ${
                          isRtl
                            ? "placeholder:text-right"
                            : "placeholder:text-left"
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="text-[11px] text-red-500 font-medium mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone Input + Country Dropdown */}
                  <div className="w-full flex flex-col text-start">
                    <div ref={dropdownRef} className="w-full relative">
                      <div
                        className={`w-full flex items-center border rounded-lg bg-white transition-colors ${
                          errors.phone
                            ? "border-red-400 bg-red-50/20"
                            : "border-gray-200 focus-within:border-brand-green"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setDropdownOpen((prev) => !prev)}
                          dir="ltr"
                          className="flex items-center gap-1 px-2.5 py-2.5 border-e border-gray-200 text-xs font-medium text-gray-700 bg-gray-50/50 hover:bg-gray-100/70 transition-colors shrink-0 rounded-s-lg cursor-pointer"
                        >
                          <CountryFlagSvg code={selectedCountry.code} />
                          <span>{selectedCountry.code}</span>
                          <FiChevronDown className="text-[11px] text-gray-500" />
                        </button>

                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone)
                              setErrors((prev) => ({ ...prev, phone: "" }));
                          }}
                          placeholder={t("phonePlaceholder")}
                          className={`flex-1 min-w-0 px-3 py-2.5 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none text-start rounded-e-lg ${
                            isRtl
                              ? "placeholder:text-right"
                              : "placeholder:text-left"
                          }`}
                        />
                      </div>

                      {dropdownOpen && (
                        <div
                          dir="ltr"
                          className="absolute left-0 right-0 top-full mt-1 z-30 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto text-left"
                        >
                          {COUNTRIES.map((country) => (
                            <button
                              key={country.code + country.label}
                              type="button"
                              onClick={() => {
                                setSelectedCountry(country);
                                setDropdownOpen(false);
                              }}
                              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs hover:bg-gray-100 transition-colors cursor-pointer ${
                                selectedCountry.code === country.code &&
                                selectedCountry.label === country.label
                                  ? "bg-gray-50 font-semibold text-gray-900"
                                  : "text-gray-700"
                              }`}
                            >
                              <CountryFlagSvg code={country.code} />
                              <span className="truncate">{country.label}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    {errors.phone && (
                      <p className="text-[11px] text-red-500 font-medium mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: ID Number */}
                <div className="w-full flex flex-col text-start mt-3">
                  <div
                    className={`w-full flex items-center border rounded-lg bg-white transition-colors px-3 py-2.5 gap-2 ${
                      errors.idNumber
                        ? "border-red-400 bg-red-50/20"
                        : "border-gray-200 focus-within:border-brand-green"
                    }`}
                  >
                    <FiCreditCard className="text-gray-400 text-sm shrink-0" />
                    <input
                      type="text"
                      value={idNumber}
                      onChange={(e) => {
                        setIdNumber(e.target.value);
                        if (errors.idNumber)
                          setErrors((prev) => ({ ...prev, idNumber: "" }));
                      }}
                      placeholder={t("idNumberPlaceholder")}
                      className={`flex-1 min-w-0 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none text-start ${
                        isRtl
                          ? "placeholder:text-right"
                          : "placeholder:text-left"
                      }`}
                    />
                  </div>
                  {errors.idNumber && (
                    <p className="text-[11px] text-red-500 font-medium mt-1">
                      {errors.idNumber}
                    </p>
                  )}
                </div>

                {/* Terms & Conditions Checkbox with Links */}
                <div className="w-full flex flex-col text-start mt-3.5">
                  <label className="w-full flex items-center justify-start gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => {
                        setAgreed(e.target.checked);
                        if (errors.agreed)
                          setErrors((prev) => ({ ...prev, agreed: "" }));
                      }}
                      className="w-3.5 h-3.5 rounded border-gray-300 text-[#59a9ff] focus:ring-0 cursor-pointer shrink-0"
                    />
                    <span className="text-[11px] text-gray-600 font-medium leading-normal">
                      {t.rich("acceptTerms", {
                        terms: (chunks) => (
                          <Link
                            href="/terms-and-conditions"
                            className="font-bold font-brand-purple hover:underline"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {chunks}
                          </Link>
                        ),
                        privacy: (chunks) => (
                          <Link
                            href="/privacy-policy"
                            className="font-bold font-brand-purple hover:underline"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {chunks}
                          </Link>
                        ),
                      })}
                    </span>
                  </label>
                  {errors.agreed && (
                    <p className="text-[11px] text-red-500 font-medium mt-1">
                      {errors.agreed}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="mt-5 bg-[#59a9ff] hover:bg-[#5f96e6] text-white font-semibold text-xs sm:text-sm px-8 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer"
                >
                  {t("createAccount")}
                </button>
              </form>

              <div className="h-1" />
            </div>
          </div>
        </div>
      )}

      <VerifyOtpModal
        isOpen={otpOpen}
        onClose={() => setOtpOpen(false)}
        onBack={() => {
          setOtpOpen(false);
          setShowRegister(true);
          if (onReopen) onReopen();
        }}
        onOpenLogin={() => {
          setOtpOpen(false);
          if (onOpenLogin) onOpenLogin();
        }}
        phoneNumber={registeredPhone}
      />
    </>
  );
}
