import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import Cottage from "@/models/Cottage";

// This route reads `request.url` at runtime — opt out of static prerendering.
export const dynamic = "force-dynamic";

/**
 * GET /api/cottages/availability
 *
 * Query params:
 *   checkIn  - ISO date string for arrival   (required)
 *   checkOut - ISO date string for departure  (required)
 *
 * Returns:
 *   { success: true, availableCottageIds: string[], bookedCottageIds: string[] }
 *
 * A cottage is considered UNAVAILABLE if it has an ACTIVE booking
 * (status "confirmed" or "pending") whose dates overlap with the
 * requested range.
 *
 * Overlap condition (half-open intervals):
 *   existingCheckIn  < requestedCheckOut
 *   existingCheckOut > requestedCheckIn
 */
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const checkInStr  = searchParams.get("checkIn");
    const checkOutStr = searchParams.get("checkOut");

    if (!checkInStr || !checkOutStr) {
      return NextResponse.json(
        { success: false, message: "checkIn and checkOut are required" },
        { status: 400 }
      );
    }

    const checkIn  = new Date(checkInStr);
    const checkOut = new Date(checkOutStr);

    if (isNaN(checkIn) || isNaN(checkOut) || checkOut <= checkIn) {
      return NextResponse.json(
        { success: false, message: "Invalid date range" },
        { status: 400 }
      );
    }

    await connectDB();

    // Find all bookings that overlap the requested range and are active
    const overlappingBookings = await Booking.find({
      status: { $in: ["confirmed", "pending"] },
      checkIn:  { $lt: checkOut }, // existing check-in is before requested check-out
      checkOut: { $gt: checkIn },  // existing check-out is after requested check-in
    })
      .select("cottage_id")
      .lean();

    const bookedCottageIds = [
      ...new Set(overlappingBookings.map((b) => String(b.cottage_id))),
    ];

    // Fetch all active cottage IDs so we can compute the available set
    const allCottages = await Cottage.find({ isActive: true })
      .select("_id")
      .lean();

    const availableCottageIds = allCottages
      .map((c) => String(c._id))
      .filter((id) => !bookedCottageIds.includes(id));

    return NextResponse.json({
      success: true,
      availableCottageIds,
      bookedCottageIds,
    });
  } catch (error) {
    console.error("[GET /api/cottages/availability]", error);
    return NextResponse.json(
      { success: false, message: "Failed to check availability" },
      { status: 500 }
    );
  }
}
