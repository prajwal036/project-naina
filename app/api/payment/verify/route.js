import { NextResponse } from "next/server";
import crypto from "crypto";
import { connectDB } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import User from "@/models/User";

/**
 * POST /api/payment/verify
 *
 * Verifies Razorpay payment signature and saves booking to MongoDB.
 *
 * Body: {
 *   razorpay_order_id: string,
 *   razorpay_payment_id: string,
 *   razorpay_signature: string,
 *   cottageId: string,       // MongoDB _id of cottage
 *   checkIn: string,
 *   checkOut: string,
 *   nights: number,
 *   guests: number,
 *   price: number,           // total in INR
 *   guestDetails: { firstName, lastName, email, phone, requests }
 * }
 */
export async function POST(req) {
  try {
    const body = await req.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      cottageId,
      checkIn,
      checkOut,
      nights,
      guests,
      price,
      guestDetails,
    } = body;

    // ── 1. Verify HMAC-SHA256 signature ──────────────────────────────────────
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    const isValid = expectedSignature === razorpay_signature;

    await connectDB();

    // ── 2. Upsert guest user (by email) ──────────────────────────────────────
    let userId = null;
    if (guestDetails?.email) {
      const user = await User.findOneAndUpdate(
        { email: guestDetails.email.toLowerCase() },
        {
          $setOnInsert: {
            name: `${guestDetails.firstName || ""} ${guestDetails.lastName || ""}`.trim(),
            email: guestDetails.email.toLowerCase(),
            phone: guestDetails.phone || "",
          },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      userId = user._id;
    }

    // ── 3. Save booking ───────────────────────────────────────────────────────
    const booking = await Booking.create({
      user_id: userId,
      cottage_id: cottageId,
      checkIn: new Date(checkIn),
      checkOut: new Date(checkOut),
      nights,
      guests,
      price,
      isPaid: isValid,
      status: isValid ? "confirmed" : "declined",
      razorpay_order_id,
      razorpay_payment_id: isValid ? razorpay_payment_id : null,
      razorpay_signature: isValid ? razorpay_signature : null,
      guestDetails,
    });

    // ── 4. Update user's lastBooking reference ────────────────────────────────
    if (userId && isValid) {
      await User.findByIdAndUpdate(userId, { lastBooking: booking._id });
    }

    if (!isValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Payment signature verification failed. Booking declined.",
          bookingId: booking._id,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Payment verified. Booking confirmed!",
        bookingId: booking._id,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[POST /api/payment/verify]", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Verification failed" },
      { status: 500 }
    );
  }
}
