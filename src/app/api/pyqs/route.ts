import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { PYQ_DATA } from "@/lib/pyqData";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const session = await getSession();
    const isAuthenticated = Boolean(session?.id);

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category"); // "btech", "cbse", "defence", "govt", "entrance"
    const college = searchParams.get("college"); // e.g. "NIMS University, Jaipur"
    const branch = searchParams.get("branch");
    const yearOrClass = searchParams.get("yearOrClass");
    const examYear = searchParams.get("examYear");
    const q = searchParams.get("q")?.toLowerCase().trim() || "";

    let filtered = [...PYQ_DATA];

    if (category && category !== "all") {
      filtered = filtered.filter((p) => p.examCategory === category);
    }

    if (college && college !== "all") {
      filtered = filtered.filter((p) => p.college?.toLowerCase().includes(college.toLowerCase()));
    }

    if (branch && branch !== "all") {
      filtered = filtered.filter((p) => p.branch?.toLowerCase().includes(branch.toLowerCase()));
    }

    if (yearOrClass && yearOrClass !== "all") {
      filtered = filtered.filter((p) => p.yearOrClass.toLowerCase().includes(yearOrClass.toLowerCase()));
    }

    if (examYear && examYear !== "all") {
      const yrNum = parseInt(examYear, 10);
      if (!isNaN(yrNum)) {
        filtered = filtered.filter((p) => p.year === yrNum);
      }
    }

    if (q) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(q) ||
        p.subject.toLowerCase().includes(q) ||
        p.examName.toLowerCase().includes(q) ||
        (p.college && p.college.toLowerCase().includes(q)) ||
        (p.branch && p.branch.toLowerCase().includes(q)) ||
        p.yearOrClass.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    return NextResponse.json({
      success: true,
      isAuthenticated,
      user: isAuthenticated ? { id: session?.id, name: session?.name, email: session?.email } : null,
      totalCount: filtered.length,
      papers: filtered.map((p) => ({
        ...p,
        // If not authenticated, mask direct sample path to enforce auth-wall
        samplePdfPath: isAuthenticated ? p.samplePdfPath : null,
        canDownload: isAuthenticated,
      })),
      stats: {
        totalPapers: PYQ_DATA.length,
        nimsPapers: PYQ_DATA.filter((p) => p.isNimsFeatured).length,
        btechPapers: PYQ_DATA.filter((p) => p.examCategory === "btech").length,
        cbsePapers: PYQ_DATA.filter((p) => p.examCategory === "cbse").length,
        defencePapers: PYQ_DATA.filter((p) => p.examCategory === "defence").length,
        govtPapers: PYQ_DATA.filter((p) => p.examCategory === "govt").length,
        entrancePapers: PYQ_DATA.filter((p) => p.examCategory === "entrance").length,
      },
    });
  } catch (error) {
    console.error("PYQ API error:", error);
    return NextResponse.json({ error: "Failed to fetch question papers" }, { status: 500 });
  }
}
