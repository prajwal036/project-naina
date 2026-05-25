import { NextResponse } from "next/server";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/**
 * POST /api/payment/create-order
 *
 * Body: {
 *   amount: number,          // total in INR (e.g. 6500)
 *   cottageId: string,       // MongoDB _id of the cottage
 *   cottageName: string,
 *   checkIn: string,         // ISO date string
 *   checkOut: string,
 *   guests: number,
 *   guestDetails: { firstName, lastName, email, phone, requests }
 * }
 *
 * Returns: { orderId, amount, currency, key }
 */
export async function POST(req) {
  try {
    const body = await req.json();
    const { amount, cottageId, cottageName, checkIn, checkOut, guests, guestDetails } = body;

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { success: false, message: "Invalid amount" },
        { status: 400 }
      );
    }

    if (!cottageId || !checkIn || !checkOut) {
      return NextResponse.json(
        { success: false, message: "Missing required booking details" },
        { status: 400 }
      );
    }

    // Razorpay amount is in paise (INR × 100)
    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
      notes: {
        cottageId,
        cottageName,
        checkIn,
        checkOut,
        guests: String(guests),
        guestEmail: guestDetails?.email || "",
      },
    });

    return NextResponse.json(
      {
        success: true,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[POST /api/payment/create-order]", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Order creation failed" },
      { status: 500 }
    );
  }
}
