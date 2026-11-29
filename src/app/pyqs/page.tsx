"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  Search,
  Lock,
  Unlock,
  Download,
  GraduationCap,
  Sparkles,
  BookOpen,
  Filter,
  ShieldAlert,
  CheckCircle2,
  ExternalLink,
  Award,
  Layers,
  Building2,
  Calendar,
  X,
  ArrowRight,
  Flame,
  Check,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { PYQ_DATA, PYQItem } from "@/lib/pyqData";

export default function PYQArchivePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  // Filters
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedCollege, setSelectedCollege] = useState<string>("all");
  const [selectedBranch, setSelectedBranch] = useState<string>("all");
  const [selectedYearOrClass, setSelectedYearOrClass] = useState<string>("all");
  const [selectedExamYear, setSelectedExamYear] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // UI State
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadSuccessTitle, setDownloadSuccessTitle] = useState<string | null>(null);

  // Quick 1-click filter for NIMS University
  const applyNimsFilter = () => {
    setSelectedCategory("btech");
    setSelectedCollege("NIMS University, Jaipur");
    setSelectedBranch("all");
    setSelectedYearOrClass("all");
    setSelectedExamYear("all");
    setSearchQuery("");
  };

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedCollege("all");
    setSelectedBranch("all");
    setSelectedYearOrClass("all");
    setSelectedExamYear("all");
    setSearchQuery("");
  };

  // Filtered List
  const filteredPapers = useMemo(() => {
    return PYQ_DATA.filter((paper) => {
      if (selectedCategory !== "all" && paper.examCategory !== selectedCategory) {
        return false;
      }
      if (
        selectedCollege !== "all" &&
        (!paper.college || !paper.college.toLowerCase().includes(selectedCollege.toLowerCase()))
      ) {
        return false;
      }
      if (
        selectedBranch !== "all" &&
        (!paper.branch || !paper.branch.toLowerCase().includes(selectedBranch.toLowerCase()))
      ) {
        return false;
      }
      if (
        selectedYearOrClass !== "all" &&
        !paper.yearOrClass.toLowerCase().includes(selectedYearOrClass.toLowerCase())
      ) {
        return false;
      }
      if (selectedExamYear !== "all" && paper.year.toString() !== selectedExamYear) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          paper.title.toLowerCase().includes(q) ||
          paper.subject.toLowerCase().includes(q) ||
          paper.examName.toLowerCase().includes(q) ||
          (paper.college && paper.college.toLowerCase().includes(q)) ||
          (paper.branch && paper.branch.toLowerCase().includes(q)) ||
          paper.yearOrClass.toLowerCase().includes(q) ||
          paper.tags.some((t) => t.toLowerCase().includes(q));
        if (!matches) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedCollege, selectedBranch, selectedYearOrClass, selectedExamYear, searchQuery]);

  // Handle Download with Strict Auth Check
  const handleDownload = async (paper: PYQItem) => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }

    try {
      setDownloadingId(paper.id);
      const res = await fetch("/api/pyqs/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paperId: paper.id }),
      });

      if (res.status === 401) {
        setAuthModalOpen(true);
        return;
      }

      if (!res.ok) {
        const err = await res.json();
        alert(err.error || "Failed to download paper");
        return;
      }

      const data = await res.json();
      if (data.downloadUrl) {
        // Trigger download in browser
        window.location.href = data.downloadUrl;
        setDownloadSuccessTitle(paper.title);
        setTimeout(() => setDownloadSuccessTitle(null), 5000);
      }
    } catch (err) {
      console.error("Download failed:", err);
      alert("Error initiating download. Please try again.");
    } finally {
      setDownloadingId(null);
    }
  };

  const categories = [
    { id: "all", label: "All Exams & Papers", icon: Layers },
    { id: "btech", label: "B.Tech Engineering", icon: GraduationCap },
    { id: "cbse", label: "CBSE School (9-12)", icon: BookOpen },
    { id: "defence", label: "Defence (NDA/CDS/CAPF)", icon: Award },
    { id: "govt", label: "UPSC & SSC Govt", icon: Building2 },
    { id: "entrance", label: "Entrance (JEE/NEET)", icon: Flame },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Hero */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-8 sm:p-12 shadow-2xl border border-indigo-800/40">
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Previous Year Question Papers
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Powered by Notepediax
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Master Your Exams with <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-indigo-200 bg-clip-text text-transparent">Official PYQs</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Access 1,250+ official and solved previous year question papers for <strong>B.Tech Semesters (NIMS University, AKTU, RTU)</strong>, <strong>CBSE Classes 9, 10, 11 & 12</strong>, <strong>UPSC NDA, CDS, CAPF</strong>, <strong>SSC CGL</strong>, and <strong>JEE / NEET Entrance</strong>.
            </p>

            {/* Quick NIMS University Highlight Badge */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={applyNimsFilter}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 transition-all transform hover:scale-105"
              >
                <GraduationCap className="w-4 h-4" />
                <span>NIMS University B.Tech Papers (1st & 2nd Year)</span>
                <span className="px-1.5 py-0.5 rounded bg-black/20 text-[10px] font-extrabold uppercase">
                  Featured
                </span>
              </button>

              <span className="text-xs text-slate-400">
                • 100% Free access for registered students
              </span>
            </div>
          </div>

          {/* Background Decorative Pattern */}
          <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 opacity-10 pointer-events-none">
            <FileText className="w-96 h-96 text-white" />
          </div>
        </div>

        {/* Auth Gate Notification Banner */}
        {!authLoading && !user ? (
          <div className="bg-gradient-to-r from-amber-500/15 via-indigo-500/15 to-blue-500/15 border-2 border-amber-500/40 dark:border-amber-500/30 rounded-2xl p-5 sm:p-6 shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow">
                <Lock className="w-5 h-5 font-black" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>Student Access Gate: Login or Sign Up Required</span>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full">
                    Protected
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                  Previous year papers and step-by-step marking schemes are reserved for registered CompX students. Create a free account or log in to unlock instant PDF downloads.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0 w-full md:w-auto">
              <Link
                href="/auth/login?redirect=/pyqs"
                className="flex-1 md:flex-none text-center px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-sm transition"
              >
                Log In to Unlock
              </Link>
              <Link
                href="/auth/register?redirect=/pyqs"
                className="flex-1 md:flex-none text-center px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-bold transition"
              >
                Create Free Account
              </Link>
            </div>
          </div>
        ) : user ? (
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow">
                <Unlock className="w-4 h-4" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                <strong>Student Access Active:</strong> Welcome, {user.name}! You have full unlimited access to view and download all previous year question papers.
              </p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/20 px-2.5 py-1 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Unlocked
            </span>
          </div>
        ) : null}

        {/* Download Success Alert */}
        {downloadSuccessTitle && (
          <div className="bg-emerald-600 text-white px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-between shadow-lg animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span>Download started for: <strong>{downloadSuccessTitle}</strong></span>
            </div>
            <button onClick={() => setDownloadSuccessTitle(null)} className="text-white/80 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Category Navigation Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  if (cat.id !== "btech" && selectedCollege === "NIMS University, Jaipur") {
                    setSelectedCollege("all");
                  }
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shadow-sm ${
                  isSelected
                    ? "bg-indigo-600 text-white shadow-indigo-500/20 scale-[1.02]"
                    : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? "text-white" : "text-indigo-500"}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Filter Bar & Search */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search subject, exam, college, or code (e.g. NIMS, DSA, Maths, NDA)..."
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-3 text-xs text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* B.Tech Specific College Selector */}
            {(selectedCategory === "all" || selectedCategory === "btech") && (
              <div className="md:col-span-3">
                <select
                  value={selectedCollege}
                  onChange={(e) => setSelectedCollege(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="all">All Colleges & Universities</option>
                  <option value="NIMS University, Jaipur">⭐ NIMS University, Jaipur</option>
                  <option value="AKTU">AKTU (Uttar Pradesh)</option>
                  <option value="RTU">RTU (Rajasthan)</option>
                  <option value="DTU">DTU (Delhi)</option>
                </select>
              </div>
            )}

            {/* Year / Class Selector */}
            <div className="md:col-span-2">
              <select
                value={selectedYearOrClass}
                onChange={(e) => setSelectedYearOrClass(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Years / Classes</option>
                <option value="1st Year">1st Year (B.Tech)</option>
                <option value="2nd Year">2nd Year (B.Tech)</option>
                <option value="Class 10">CBSE Class 10</option>
                <option value="Class 12">CBSE Class 12</option>
                <option value="Class 9">CBSE Class 9</option>
                <option value="Class 11">CBSE Class 11</option>
                <option value="NDA">NDA Entrance</option>
                <option value="CDS">CDS Entrance</option>
                <option value="CAPF">CAPF (AC)</option>
                <option value="UPSC CSE">UPSC CSE (IAS)</option>
                <option value="SSC CGL">SSC CGL</option>
                <option value="JEE">JEE Main / Adv</option>
                <option value="NEET">NEET UG</option>
              </select>
            </div>

            {/* Exam Year Selector */}
            <div className="md:col-span-2">
              <select
                value={selectedExamYear}
                onChange={(e) => setSelectedExamYear(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Exam Years</option>
                <option value="2025">2025 Papers</option>
                <option value="2024">2024 Papers</option>
                <option value="2023">2023 Papers</option>
                <option value="2022">2022 Papers</option>
                <option value="2021">2021 Papers</option>
              </select>
            </div>
          </div>

          {/* Active Filter Tags & Reset */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="flex items-center gap-1.5 text-slate-500">
              <Filter className="w-3.5 h-3.5" />
              <span>Showing <strong>{filteredPapers.length}</strong> matching papers</span>
              {selectedCollege === "NIMS University, Jaipur" && (
                <span className="ml-1 bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-bold px-2 py-0.5 rounded-md">
                  🎓 NIMS University Filter Active
                </span>
              )}
            </div>

            {(selectedCategory !== "all" || selectedCollege !== "all" || selectedYearOrClass !== "all" || selectedExamYear !== "all" || searchQuery) && (
              <button
                onClick={resetFilters}
                className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
              >
                Reset All Filters
              </button>
            )}
          </div>
        </div>

        {/* Paper Grid */}
        {filteredPapers.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <FileText className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">No Question Papers Found</h3>
            <p className="text-sm text-slate-500 max-w-sm mx-auto">
              We couldn't find any papers matching your current filters. Try resetting filters or searching with a different subject name.
            </p>
            <button
              onClick={resetFilters}
              className="mt-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition"
            >
              Show All Papers
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPapers.map((paper) => {
              const isDownloading = downloadingId === paper.id;
              return (
                <div
                  key={paper.id}
                  className={`relative flex flex-col justify-between bg-white dark:bg-slate-900 rounded-2xl p-5 border transition-all duration-200 hover:shadow-lg ${
                    paper.isNimsFeatured
                      ? "border-amber-400/60 dark:border-amber-500/40 shadow-amber-500/5 bg-gradient-to-b from-amber-50/20 via-white to-white dark:from-amber-950/10 dark:via-slate-900 dark:to-slate-900"
                      : "border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600"
                  }`}
                >
                  {/* Top Metadata Badges */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded-md">
                        {paper.yearOrClass} {paper.semester ? `• ${paper.semester}` : ""}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          {paper.year}
                        </span>

                        {paper.isNimsFeatured && (
                          <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500 text-slate-950 px-1.5 py-0.5 rounded shadow-sm">
                            NIMS
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Paper Title */}
                    <div>
                      <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug line-clamp-2">
                        {paper.title}
                      </h3>
                      {paper.college && (
                        <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mt-1 flex items-center gap-1">
                          <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{paper.college}</span>
                        </p>
                      )}
                      {!paper.college && (
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{paper.examName}</span>
                        </p>
                      )}
                    </div>

                    {/* Branch or Subject Details */}
                    {paper.branch && (
                      <div className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Branch:</span> {paper.branch}
                      </div>
                    )}

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {paper.hasSolutions && (
                        <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          Marking Scheme / Solved
                        </span>
                      )}
                      {paper.paperCode && (
                        <span className="text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-1.5 py-0.5 rounded">
                          Code: {paper.paperCode}
                        </span>
                      )}
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 px-1.5 py-0.5">
                        {paper.pagesCount} Pages • {paper.fileSize}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Action Area */}
                  <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                    <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                      FREE PDF
                    </span>

                    {user ? (
                      <button
                        onClick={() => handleDownload(paper)}
                        disabled={isDownloading}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition disabled:opacity-50"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{isDownloading ? "Preparing..." : "Download PDF"}</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => setAuthModalOpen(true)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold shadow-sm transition"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Login to Download</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Auth Gate Modal (Shown when unauthenticated student tries to download) */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative space-y-6">
            
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-gradient-to-tr from-amber-500 to-indigo-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/20">
                <Lock className="w-7 h-7" />
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                Login Required
              </h3>
              
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Previous Year Question Papers for <strong>NIMS University</strong>, <strong>B.Tech</strong>, <strong>CBSE</strong>, <strong>NDA/CDS</strong>, and <strong>JEE/NEET</strong> are unlocked exclusively for registered CompX students.
              </p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs space-y-2">
              <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>100% Free Instant Access with Your Account</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 pl-6">
                No credit card, payment, or subscription needed. One free student account gives you unlimited downloads of all question papers.
              </p>
            </div>

            <div className="space-y-2.5">
              <Link
                href="/auth/login?redirect=/pyqs"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-500/20 transition"
              >
                <span>Sign In to Access Papers</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/auth/register?redirect=/pyqs"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-sm font-bold transition"
              >
                Create New Student Account
              </Link>
            </div>

            <p className="text-[11px] text-center text-slate-400">
              CompX Digital Notes & PYQs • Powered by Notepediax
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
