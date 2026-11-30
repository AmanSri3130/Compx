"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { X, Sparkles, Tag, Check, ArrowRight, Gift, Flame, Percent } from "lucide-react";

export function CouponDiscountModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const couponCode = "COMPX";

  useEffect(() => {
    // Check if dismissed in this session
    const dismissed = sessionStorage.getItem("compx_coupon_dismissed");
    if (!dismissed) {
      // Show popup after 3.5 seconds
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("compx_coupon_dismissed", "true");
  };

  const handleCopy = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(couponCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-md bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-amber-500/40 rounded-3xl p-6 sm:p-8 text-white shadow-2xl shadow-amber-500/10 overflow-hidden transform transition-all scale-100 animate-scaleUp">
        
        {/* Glow Effects */}
        <div className="absolute -top-20 -right-20 w-44 h-44 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-44 h-44 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close discount popup"
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 rounded-full transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Badge */}
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 text-[11px] font-black uppercase tracking-wider rounded-full flex items-center gap-1.5 shadow-md">
            <Flame className="w-3.5 h-3.5 fill-current" />
            Special Exam Season Offer
          </span>
          <span className="text-[11px] font-bold text-amber-400 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            Limited Time
          </span>
        </div>

        {/* Headline */}
        <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
          Get Flat <span className="text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-lg border border-amber-400/20">50% OFF</span> on All Study Notes!
        </h3>

        {/* Body Text */}
        <p className="text-xs text-slate-300 mt-2 leading-relaxed">
          Prepare for your upcoming Semester & Competitive Exams with Topper Handwritten Notes, Formula Sheets, and Mindmaps. Apply the promo code below at checkout:
        </p>

        {/* Coupon Code Box */}
        <div className="mt-5 p-4 bg-slate-800/80 border-2 border-dashed border-amber-400/60 rounded-2xl flex items-center justify-between gap-3 relative">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Percent className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">Coupon Code</span>
              <span className="text-xl sm:text-2xl font-black text-amber-400 tracking-wider font-mono">
                {couponCode}
              </span>
            </div>
          </div>

          <button
            onClick={handleCopy}
            className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-1.5 shadow-md ${
              copied
                ? "bg-emerald-600 text-white"
                : "bg-amber-400 hover:bg-amber-300 text-slate-950"
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Tag className="w-3.5 h-3.5" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 space-y-2.5">
          <Link
            href="/browse"
            onClick={handleClose}
            className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-400 hover:to-indigo-500 text-slate-950 font-black text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition hover:scale-[1.02]"
          >
            <span>Explore Notes & Claim 50% Off</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </Link>

          <button
            onClick={handleClose}
            className="w-full text-center text-xs font-semibold text-slate-400 hover:text-slate-200 transition py-1"
          >
            No thanks, I will pay full price
          </button>
        </div>

        {/* Footer Guarantee */}
        <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-center gap-2 text-[11px] text-slate-400">
          <Gift className="w-3.5 h-3.5 text-indigo-400" />
          <span>Valid across B.Tech, JEE/NEET, UPSC & School Board Notes</span>
        </div>
      </div>
    </div>
  );
}
