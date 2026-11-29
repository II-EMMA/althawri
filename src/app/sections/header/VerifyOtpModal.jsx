"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { FiX } from "react-icons/fi";
import CampanyLogo from "@/assets/images/white-logo.svg";
import gsap from "gsap";

const OTP_LENGTH = 6;
const INITIAL_SECONDS = 60;

function formatRegisteredPhone(rawPhone) {
  if (!rawPhone) return "";
  const digitsOnly = String(rawPhone).replace(/\D/g, "");
  return digitsOnly.replace(/^0+/, "") || digitsOnly;
}

export default function VerifyOtpModal({
  isOpen,
  onClose,
  onBack,
  onOpenLogin,
  phoneNumber = "",
  onVerified,
}) {
  const locale = useLocale();
  const isRtl = locale === "ar";
  const t = useTranslations("VerifyOtpModal");

  const [otp, setOtp] = useState(() => Array(OTP_LENGTH).fill(""));
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [error, setError] = useState("");
  const [verifiedMessage, setVerifiedMessage] = useState(false);

  const backdropRef = useRef(null);
  const modalRef = useRef(null);
  const inputRefs = useRef([]);
  const isClosingRef = useRef(false);

  const formattedPhone = formatRegisteredPhone(phoneNumber);

  useEffect(() => {
    if (!isOpen) return;
    isClosingRef.current = false;
    setOtp(Array(OTP_LENGTH).fill(""));
    setSecondsLeft(INITIAL_SECONDS);
    setError("");
    setVerifiedMessage(false);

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

    const focusTimer = setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 120);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, secondsLeft]);

  const handleClose = () => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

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
        onComplete: () => {
          isClosingRef.current = false;
          onClose();
        },
      });
    } else {
      isClosingRef.current = false;
      onClose();
    }
  };

  const handleBackClick = () => {
    if (onBack) {
      onBack();
    } else {
      handleClose();
    }
  };

  const handleDigitChange = (index, value) => {
    const digits = value.replace(/\D/g, "");
    if (error) setError("");
    if (verifiedMessage) setVerifiedMessage(false);

    if (!digits) {
      const next = [...otp];
      next[index] = "";
      setOtp(next);
      return;
    }

    if (digits.length > 1) {
      const next = [...otp];
      for (let i = 0; i < OTP_LENGTH - index; i++) {
        next[index + i] = digits[i] || "";
      }
      setOtp(next);
      const focusIdx = Math.min(index + digits.length, OTP_LENGTH - 1);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...otp];
    next[index] = digits;
    setOtp(next);

    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) return;
    if (error) setError("");
    if (verifiedMessage) setVerifiedMessage(false);

    const next = Array(OTP_LENGTH).fill("");
    for (let i = 0; i < OTP_LENGTH; i++) {
      next[i] = pasted[i] || "";
    }
    setOtp(next);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH) - 1;
    if (focusIdx >= 0) {
      inputRefs.current[focusIdx]?.focus();
    }
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setOtp(Array(OTP_LENGTH).fill(""));
    setError("");
    setVerifiedMessage(false);
    setSecondsLeft(INITIAL_SECONDS);
    inputRefs.current[0]?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < OTP_LENGTH) {
      setError(t("incompleteCode"));
      setVerifiedMessage(false);
      return;
    }

    setError("");
    setVerifiedMessage(true);
    if (onVerified) {
      onVerified(code);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      onClick={handleClose}
      dir={isRtl ? "rtl" : "ltr"}
      className="fixed inset-0 z-[100] bg-black/45 flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl rounded-4xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[350px] my-auto"
      >
        {/* 1st Div in DOM -> Right side in RTL: Purple Brand Panel */}
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(78, 70, 128, 0.72) 0%, rgba(102, 93, 154, 0.68) 100%)",
          }}
          className="md:col-span-5 md:order-1 order-2 text-white p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-6"
        >
          <div className="flex flex-col items-center gap-2">
            <Image
              src={CampanyLogo}
              alt="company logo"
              className="h-12 sm:h-14 w-auto object-contain"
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

        {/* 2nd Div in DOM -> Left side in RTL: White OTP Form */}
        <div className="md:col-span-7 md:order-2 order-1 p-5 sm:p-8 flex flex-col justify-between bg-white relative">
          {/* Top Bar: Modal Title & Close Button */}
          <div className="flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-bold text-gray-800">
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

          {/* Center OTP Content */}
          <form
            onSubmit={handleSubmit}
            className="my-auto py-5 flex flex-col items-center text-center max-w-md w-full mx-auto"
          >
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5">
              {t("codeSentTitle")}
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              {t("enterCodeSubtitle")}
            </p>
            {formattedPhone && (
              <p
                dir="ltr"
                className="text-xs font-semibold text-gray-600 mt-0.5 mb-5"
              >
                {formattedPhone}
              </p>
            )}
            {!formattedPhone && <div className="mb-5" />}

            {/* 6 OTP Boxes */}
            <div
              dir="ltr"
              onPaste={handlePaste}
              className="flex items-center justify-center gap-2 sm:gap-2.5 w-full"
            >
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  aria-label={`OTP digit ${idx + 1}`}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleDigitKeyDown(idx, e)}
                  className={`w-10 h-11 sm:w-12 sm:h-12 text-center text-sm sm:text-base font-bold text-gray-900 rounded-md border bg-white focus:outline-none transition-colors ${
                    error
                      ? "border-red-400 focus:border-red-500"
                      : "border-gray-300 focus:border-brand-purple"
                  }`}
                />
              ))}
            </div>

            {/* Error / Success Feedback */}
            {(error || verifiedMessage) && (
              <div className="mt-2.5 min-h-[18px]">
                {error && (
                  <p className="text-[11px] text-red-500 font-medium">
                    {error}
                  </p>
                )}
                {verifiedMessage && !error && (
                  <p className="text-[11px] text-brand-green font-medium">
                    {t("verifiedSuccess")}
                  </p>
                )}
              </div>
            )}

            {/* Confirm Button */}
            <button
              type="submit"
              className="mt-5 bg-[#665d9a] hover:bg-[#574e88] text-white font-semibold text-xs sm:text-sm px-10 py-2.5 rounded-md shadow-sm transition-all cursor-pointer"
            >
              {t("confirm")}
            </button>

            {/* Countdown / Resend Row */}
            <div className="mt-4 text-xs font-semibold min-h-[20px] flex items-center justify-center">
              {secondsLeft > 0 ? (
                <p className="text-gray-700">
                  {t("waitBeforeResend", { seconds: secondsLeft })}
                </p>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-brand-purple hover:underline font-bold cursor-pointer"
                >
                  {t("resendCode")}
                </button>
              )}
            </div>
          </form>

          {/* Bottom Back Button */}
          <div className="flex items-center justify-start pt-1">
            <button
              type="button"
              onClick={handleBackClick}
              className="px-4 py-1.5 rounded-full border border-brand-purple bg-white hover:bg-brand-purple hover:text-white text-xs font-bold font-brand-purple transition-colors cursor-pointer"
            >
              {t("back")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
