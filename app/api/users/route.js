import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/getServerSession";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

/**
 * GET /api/users  (Admin only)
 * Returns paginated users.
 * Query params: page (default 1), limit (default 20)
 */
export async function GET(req) {
  const { error, status } = await requireAdmin();
  if (error) return NextResponse.json({ error }, { status });

  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const limit = Math.min(100, parseInt(searchParams.get("limit") || "20"));
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select("name email isAdmin createdAt")
        .lean(),
      User.countDocuments(),
    ]);

    return NextResponse.json({ success: true, data: users, total, page, limit });
  } catch (err) {
    console.error("[GET /api/users]", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
