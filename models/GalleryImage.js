import mongoose from "mongoose";

const GALLERY_CATEGORIES = ["cottages", "restaurant", "outdoor"];

const GalleryImageSchema = new mongoose.Schema(
  {
    // ── Metadata ───────────────────────────────────────
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    category: {
      type: String,
      enum: {
        values: GALLERY_CATEGORIES,
        message: "Category must be one of: cottages, restaurant, outdoor",
      },
      required: [true, "Category is required"],
    },

    // ── Storage ────────────────────────────────────────
    /** Full public CDN URL from Supabase */
    url: {
      type: String,
      required: [true, "Image URL is required"],
    },
    /** Storage path inside the bucket, e.g. "gallery/img_1234.jpg" */
    path: {
      type: String,
      required: [true, "Storage path is required"],
      unique: true,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

// Useful indexes for category filtering and chronological ordering
GalleryImageSchema.index({ category: 1, createdAt: -1 });

export default mongoose.models.GalleryImage ||
  mongoose.model("GalleryImage", GalleryImageSchema);
