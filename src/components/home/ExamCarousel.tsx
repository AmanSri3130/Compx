"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Sparkles, BookOpen, GraduationCap, Award, ArrowRight } from "lucide-react";

interface SlideItem {
  id: string;
  tag: string;
  tagColor: string;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  image: string;
  badgeText: string;
  stats: { label: string; value: string }[];
}

const slides: SlideItem[] = [
  {
    id: "jee-neet",
    tag: "JEE Main / Advanced & NEET UG",
    tagColor: "bg-blue-600",
    title: "Kota Formula Sheets & High-Yield Handwritten Notes",
    subtitle: "Crack India's Toughest Engineering & Medical Entrances",
    description: "Hand-curated mindmaps, NCERT line-by-line diagram summaries, and rapid-revision formula sheets prepared by Top 100 AIR rankers.",
    ctaText: "Explore JEE & NEET Notes",
    ctaHref: "/browse?category=engineering-medical-entrance",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1600&q=85",
    badgeText: "AIR 1 Verified Notes",
    stats: [
      { label: "Formula Sheets", value: "250+" },
      { label: "Diagrams & Tricks", value: "1,200+" },
      { label: "Student Rating", value: "4.9 ★" },
    ],
  },
  {
    id: "upsc-gov",
    tag: "UPSC CSE, State PSC & Civil Services",
    tagColor: "bg-amber-600",
    title: "UPSC Toppers' Mindmaps & Crisp Static GS Notes",
    subtitle: "Holistic Prelims + Mains Syllabus Mastery",
    description: "Modern History, Indian Polity, Geography, Economy, and Ethics summaries distilled from standard textbooks (Laxmikanth, Spectrum, Ramesh Singh).",
    ctaText: "Browse UPSC Notes",
    ctaHref: "/browse?category=upsc-cse",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1600&q=85",
    badgeText: "IAS / IPS Mentor Curated",
    stats: [
      { label: "Syllabus Covered", value: "100%" },
      { label: "Flowcharts", value: "850+" },
      { label: "Active Aspirants", value: "45,000+" },
    ],
  },
  {
    id: "btech-eng",
    tag: "B.Tech / B.E. Engineering (All Branches)",
    tagColor: "bg-indigo-600",
    title: "Computer Science, AI, ECE & Core Semester Notes",
    subtitle: "Score 9+ CGPA with Exam-Oriented University Units",
    description: "Complete Unit I to V notes with clean architecture diagrams, code implementations, and previous 5 years' university questions for Mid-sems and End-sems.",
    ctaText: "Get B.Tech Semester Notes",
    ctaHref: "/browse?category=btech-cse-it",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1600&q=85",
    badgeText: "Semester Exam Ready",
    stats: [
      { label: "Branches", value: "CSE/IT/ECE/Mech" },
      { label: "University Units", value: "1 to 5" },
      { label: "Solved PYQs", value: "5 Years" },
    ],
  },
  {
    id: "school-boards",
    tag: "CBSE & ICSE Board Exams (Class 9 - 12)",
    tagColor: "bg-emerald-600",
    title: "Board Toppers' Answers, NCERT Solutions & Cheat Sheets",
    subtitle: "Everything You Need for 95%+ in Board Exams",
    description: "Strictly aligned with latest CBSE/ICSE patterns. Step-by-step mathematical proofs, chemistry reaction mechanisms, and biology high-scoring points.",
    ctaText: "Explore Board Notes",
    ctaHref: "/browse?category=cbse-class-12",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=85",
    badgeText: "CBSE & ICSE 2026-27",
    stats: [
      { label: "Chapters", value: "All NCERT" },
      { label: "Solved Papers", value: "10+ Years" },
      { label: "Free PDF Downloads", value: "Available" },
    ],
  },
  {
    id: "ssc-defence",
    tag: "SSC CGL, Banking, Defence (NDA / CDS)",
    tagColor: "bg-rose-600",
    title: "Speed Maths Shortcuts, Reasoning Tricks & English Vocab",
    subtitle: "Maximize Speed and Accuracy in CBT Exam Papers",
    description: "Vedic maths calculation shortcuts, grammar rules, static GK capsules, and defence current affairs crafted for time-constrained competitive exams.",
    ctaText: "Browse Govt Job Notes",
    ctaHref: "/browse?category=ssc-cgl-chsl",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1600&q=85",
    badgeText: "Time-Saving Shortcuts",
    stats: [
      { label: "Maths Tricks", value: "300+" },
      { label: "GK Flashcards", value: "2,500+" },
      { label: "Success Rate", value: "94%" },
    ],
  },
];

export function ExamCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  return (
    <section
      className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Carousel Container */}
      <div className="relative overflow-hidden rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 aspect-[16/9] sm:aspect-[21/9] min-h-[380px] sm:min-h-[440px]">
        
        {/* Slides */}
        {slides.map((slide, idx) => {
          const isActive = idx === current;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 pointer-events-none z-0"
              }`}
            >
              {/* Background Image */}
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center scale-105 filter brightness-95"
              />

              {/* Rich Multi-Layer Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/30 sm:bg-gradient-to-r sm:from-slate-950 sm:via-slate-950/90 sm:to-transparent" />

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end sm:justify-center p-6 sm:p-12 lg:p-14 max-w-2xl text-white space-y-3.5">
                
                {/* Top Badge Row */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`${slide.tagColor} text-white text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md flex items-center gap-1.5`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    {slide.tag}
                  </span>
                  <span className="bg-white/10 backdrop-blur-md text-amber-300 border border-amber-300/30 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    {slide.badgeText}
                  </span>
                </div>

                {/* Main Heading */}
                <h2 className="text-xl sm:text-3xl lg:text-4xl font-black text-white leading-tight drop-shadow-sm">
                  {slide.title}
                </h2>

                <p className="text-xs sm:text-sm text-indigo-200 font-semibold hidden sm:block">
                  {slide.subtitle}
                </p>

                <p className="text-xs text-slate-300 line-clamp-2 sm:line-clamp-3 leading-relaxed">
                  {slide.description}
                </p>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10 hidden sm:grid">
                  {slide.stats.map((s, i) => (
                    <div key={i} className="text-left">
                      <div className="text-base lg:text-lg font-black text-white">{s.value}</div>
                      <div className="text-[10px] text-slate-400 font-medium">{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Call to Action Button */}
                <div className="pt-2">
                  <Link
                    href={slide.ctaHref}
                    className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-400 hover:to-indigo-500 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg shadow-amber-500/20 transition-all hover:scale-105"
                  >
                    <span>{slide.ctaText}</span>
                    <ArrowRight className="w-4 h-4 text-slate-950" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        {/* Left / Right Nav Arrows */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-900/60 hover:bg-slate-900/90 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition hover:scale-110"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-slate-900/60 hover:bg-slate-900/90 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition hover:scale-110"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Indicators Dots */}
        <div className="absolute bottom-3 sm:bottom-4 right-4 sm:right-10 z-20 flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-8 h-2 bg-amber-400 shadow-md"
                  : "w-2 h-2 bg-white/40 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
