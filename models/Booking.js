import mongoose from "mongoose";

/**
 * Booking Status:
 *   "pending"   - order created, payment not yet attempted
 *   "confirmed" - payment verified successfully
 *   "declined"  - payment failed or dismissed by user
 *   "cancelled" - cancelled after confirmation
 */
const BOOKING_STATUSES = ["pending", "confirmed", "declined", "cancelled"];

const BookingSchema = new mongoose.Schema(
  {
    // ── Relations ─────────────────────────────────────
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null, // null for guest checkouts (no account required)
    },
    cottage_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cottage",
      required: [true, "Cottage reference is required"],
    },

    // ── Stay details ──────────────────────────────────
    checkIn: {
      type: Date,
      required: [true, "Check-in date is required"],
    },
    checkOut: {
      type: Date,
      required: [true, "Check-out date is required"],
      validate: {
        validator: function (val) {
          return val > this.checkIn;
        },
        message: "Check-out must be after check-in",
      },
    },
    nights: {
      type: Number,
      min: [1, "Minimum stay is 1 night"],
    },
    guests: {
      type: Number,
      default: 2,
      min: [1, "At least 1 guest required"],
      max: [8, "Maximum 8 guests per booking"],
    },

    // ── Pricing ───────────────────────────────────────
    price: {
      type: Number, // total amount in INR (including taxes)
      required: [true, "Total price is required"],
      min: [0, "Price cannot be negative"],
    },

    // ── Payment ───────────────────────────────────────
    isPaid: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: BOOKING_STATUSES,
      default: "pending",
    },
    razorpay_order_id: {
      type: String,
      default: null,
    },
    razorpay_payment_id: {
      type: String,
      default: null,
    },
    razorpay_signature: {
      type: String,
      default: null,
    },

    // ── Guest details (snapshot at time of booking) ───
    guestDetails: {
      firstName: { type: String, trim: true },
      lastName: { type: String, trim: true },
      email: {
        type: String,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Invalid email"],
      },
      phone: { type: String, trim: true },
      requests: { type: String, default: "" }, // special requests
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

// Useful indexes for admin queries
BookingSchema.index({ cottage_id: 1, checkIn: 1, checkOut: 1 });
BookingSchema.index({ "guestDetails.email": 1 });
BookingSchema.index({ status: 1 });

export default mongoose.models.Booking ||
  mongoose.model("Booking", BookingSchema);
