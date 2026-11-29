import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { PYQ_DATA } from "@/lib/pyqData";
import { generateSignedDownloadToken } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const session = await getSession();

    // STRICT AUTH GUARD: Only authenticated students/admins can download
    if (!session || !session.id) {
      return NextResponse.json(
        {
          error: "AUTH_REQUIRED",
          message: "Please log in or create a free CompX account to access and download previous year question papers.",
          redirectUrl: "/auth/login?redirect=/pyqs",
        },
        { status: 401 }
      );
    }

    const { paperId } = await req.json();
    if (!paperId) {
      return NextResponse.json({ error: "Paper ID is required" }, { status: 400 });
    }

    const paper = PYQ_DATA.find((p) => p.id === paperId);
    if (!paper) {
      return NextResponse.json({ error: "Requested question paper not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      paperTitle: paper.title,
      downloadUrl: `/api/pyqs/download/${paper.id}`,
      subject: paper.subject,
      year: paper.year,
      college: paper.college || "CompX Board Archive",
    });
  } catch (error) {
    console.error("PYQ Download API error:", error);
    return NextResponse.json({ error: "Internal server error processing download" }, { status: 500 });
  }
}
