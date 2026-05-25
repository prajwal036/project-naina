import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/getServerSession";
import { connectDB } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import User from "@/models/User";
import Cottage from "@/models/Cottage";

export async function GET() {
  const { error, status } = await requireAdmin();
  if (error) return NextResponse.json({ error }, { status });

  await connectDB();

  const [totalBookings, confirmedBookings, totalUsers, totalCottages] =
    await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ status: "confirmed" }),
      User.countDocuments(),
      Cottage.countDocuments(),
    ]);

  // Total confirmed revenue
  const revenueAgg = await Booking.aggregate([
    { $match: { status: "confirmed" } },
    { $group: { _id: null, total: { $sum: "$price" } } },
  ]);
  const totalRevenue = revenueAgg[0]?.total ?? 0;

  // Recent 6 bookings with cottage name
  const recentBookings = await Booking.find()
    .sort({ createdAt: -1 })
    .limit(6)
    .populate("cottage_id", "name")
    .lean();

  // Recent 6 users
  const recentUsers = await User.find()
    .sort({ createdAt: -1 })
    .limit(6)
    .select("name email isAdmin createdAt")
    .lean();

  return NextResponse.json({
    stats: {
      totalBookings,
      confirmedBookings,
      totalRevenue,
      totalUsers,
      totalCottages,
    },
    recentBookings,
    recentUsers,
  });
}
