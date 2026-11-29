import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { PYQ_DATA } from "@/lib/pyqData";
import path from "path";
import fs from "fs";

export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getSession();

    // STRICT AUTH GUARD: Must be logged in
    if (!session || !session.id) {
      return NextResponse.json(
        {
          error: "AUTH_REQUIRED",
          message: "Please log in or sign up to download previous year question papers.",
          redirectUrl: "/auth/login?redirect=/pyqs",
        },
        { status: 401 }
      );
    }

    const { id } = params;
    const paper = PYQ_DATA.find((p) => p.id === id);

    if (!paper) {
      return NextResponse.json({ error: "Question paper not found" }, { status: 404 });
    }

    const projectRoot = process.cwd();
    const filePath = path.join(projectRoot, paper.samplePdfPath);

    if (!fs.existsSync(filePath)) {
      // Fallback to any available sample pdf in storage
      const fallbackPath = path.join(projectRoot, "storage", "sample-pdfs", "btech-os-dbms-notes.pdf");
      if (fs.existsSync(fallbackPath)) {
        const fileBuffer = fs.readFileSync(fallbackPath);
        const safeName = `${paper.id}.pdf`;
        return new NextResponse(fileBuffer, {
          status: 200,
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="${safeName}"`,
            "X-CompX-Licensed-To": session.email || "CompX Student",
          },
        });
      }
      return NextResponse.json({ error: "PDF file is temporarily unavailable" }, { status: 404 });
    }

    const fileBuffer = fs.readFileSync(filePath);
    const safeName = `${paper.id}.pdf`;

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${safeName}"`,
        "Content-Length": fileBuffer.length.toString(),
        "X-CompX-Licensed-To": session.email || "CompX Student",
        "Cache-Control": "private, no-cache, no-store",
      },
    });
  } catch (error) {
    console.error("PYQ file stream error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
