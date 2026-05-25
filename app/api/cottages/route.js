import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Cottage from "@/models/Cottage";
import { requireAdmin } from "@/lib/getServerSession";

/**
 * GET /api/cottages
 * Returns all active cottages, sorted by priceNum ascending.
 * Admin can pass ?all=true to include inactive cottages.
 */
export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const showAll = searchParams.get("all") === "true";

    const query = showAll ? {} : { isActive: true };

    const cottages = await Cottage.find(query)
      .sort({ priceNum: 1 })
      .lean(); // plain JS objects (faster, no Mongoose overhead on read)

    return NextResponse.json(
      { success: true, data: cottages },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GET /api/cottages]", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch cottages" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/cottages  (Admin only)
 * Create a new cottage.
 */
export async function POST(req) {
  const { error, status } = await requireAdmin();
  if (error) return NextResponse.json({ error }, { status });

  try {
    await connectDB();
    const body = await req.json();
    const cottage = await Cottage.create(body);
    return NextResponse.json({ success: true, data: cottage }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/cottages]", err);
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}

