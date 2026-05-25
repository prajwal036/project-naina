import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/getServerSession";
import { connectDB } from "@/lib/mongodb";
import Booking from "@/models/Booking";

/**
 * GET /api/bookings  (Admin only)
 * Returns all bookings with cottage name populated.
 * Query params: page, limit, status
 */
export async function GET(req) {
  const { error, status } = await requireAdmin();
  if (error) return NextResponse.json({ error }, { status });

  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const limit = Math.min(100, parseInt(searchParams.get("limit") || "50"));
    const statusFilter = searchParams.get("status");
    const skip = (page - 1) * limit;

    const query = statusFilter ? { status: statusFilter } : {};

    const [bookings, total] = await Promise.all([
      Booking.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("cottage_id", "name cottage_id")
        .lean(),
      Booking.countDocuments(query),
    ]);

    return NextResponse.json({ success: true, data: bookings, total, page, limit });
  } catch (err) {
    console.error("[GET /api/bookings]", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
