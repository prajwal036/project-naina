import mongoose from "mongoose";

const CottageSchema = new mongoose.Schema(
  {
    /**
     * Human-readable unique slug, e.g. "buttercup-tiny-french".
     * Used in the /api/cottages/:id endpoint.
     */
    cottage_id: {
      type: String,
      required: [true, "cottage_id (slug) is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    // ── Display info ──────────────────────────────────
    name: {
      type: String,
      required: [true, "Cottage name is required"],
      trim: true,
    },
    tagline: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    tag: {
      type: String, // e.g. "Best Value", "Most Popular"
      trim: true,
    },
    tagColor: {
      type: String, // Tailwind class, e.g. "bg-amber-600"
      trim: true,
    },

    // ── Pricing ───────────────────────────────────────
    price: {
      type: String, // display string e.g. "5,027"
    },
    priceNum: {
      type: Number,
      required: [true, "Price (numeric) is required"],
      min: [0, "Price cannot be negative"],
    },

    // ── Specs ─────────────────────────────────────────
    sleeps: {
      type: Number,
      default: 2,
    },
    size: {
      type: String, // e.g. "9 m²"
    },
    beds: {
      type: String, // e.g. "1 Queen Bed"
    },
    ac: {
      type: Boolean,
      default: false,
    },

    // ── Media ─────────────────────────────────────────
    images: {
      type: [String],
      validate: {
        validator: (arr) => arr.length > 0,
        message: "At least one image is required",
      },
    },

    // ── Features ──────────────────────────────────────
    amenities: {
      type: [String],
      default: [],
    },
    highlights: {
      type: [String],
      default: [],
    },

    // ── Status ────────────────────────────────────────
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

// Text index for search (optional future use)
CottageSchema.index({ name: "text", description: "text" });

export default mongoose.models.Cottage ||
  mongoose.model("Cottage", CottageSchema);
