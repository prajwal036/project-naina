/**
 * Seed script — run once to populate the Cottages collection.
 *
 * Usage:
 *   node scripts/seed.js
 *
 * Make sure MONGODB_URI is set in your environment:
 *   MONGODB_URI=mongodb+srv://... node scripts/seed.js
 */

import mongoose from "mongoose";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import path from "path";

// Load .env.local
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env.local") });

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("❌  MONGODB_URI is not set in .env.local");
  process.exit(1);
}

// ── Schema (inline for portability) ─────────────────────────────────────────
const CottageSchema = new mongoose.Schema(
  {
    cottage_id: { type: String, required: true, unique: true, lowercase: true },
    name: { type: String, required: true },
    tagline: String,
    description: String,
    tag: String,
    tagColor: String,
    price: String,
    priceNum: { type: Number, required: true },
    sleeps: { type: Number, default: 2 },
    size: String,
    beds: String,
    ac: { type: Boolean, default: false },
    images: [String],
    amenities: [String],
    highlights: [String],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Cottage =
  mongoose.models.Cottage || mongoose.model("Cottage", CottageSchema);

// ── Data ─────────────────────────────────────────────────────────────────────
const cottages = [
  {
    cottage_id: "buttercup-tiny-french",
    name: "Buttercup Tiny French",
    tagline: "A sunny non-AC hideaway with lake views.",
    description:
      "Wake up to the gentle shimmer of Pawna Lake from this cosy Buttercup cottage. A cheerful non-AC retreat featuring a queen bed, private bathroom, housekeeping, and lakeside serenity — perfect for a budget-friendly escape into nature.",
    price: "5,027",
    priceNum: 5027,
    sleeps: 2,
    size: "9 m²",
    beds: "1 Queen Bed",
    ac: false,
    images: ["/img/img2.jpeg", "/img/img5.jpeg", "/img/img8.jpeg"],
    amenities: [
      "Lake View",
      "Room Service",
      "Housekeeping",
      "Parking",
      "Free Wi-Fi",
      "Laundry",
    ],
    highlights: [
      "Stunning Pawna Lake views",
      "1 Queen bed with fresh linens",
      "Daily housekeeping",
      "Free onsite parking",
    ],
    tag: "Best Value",
    tagColor: "bg-amber-600",
  },
  {
    cottage_id: "cherry-blossom-tiny-french",
    name: "Cherry Blossom Tiny French",
    tagline: "Charming non-AC cottage with in-room dining.",
    description:
      "The Cherry Blossom cottage blends rustic French charm with lake-facing tranquillity. A non-AC unit offering in-room dining, complimentary mineral water, and daily housekeeping — ideal for those who love the breeze over the air conditioning.",
    price: "5,027",
    priceNum: 5027,
    sleeps: 2,
    size: "9 m²",
    beds: "1 Queen Bed",
    ac: false,
    images: ["/img/img3.jpeg", "/img/img6.jpeg", "/img/img9.jpeg"],
    amenities: [
      "Lake View",
      "In-room Dining",
      "Mineral Water",
      "Housekeeping",
      "Parking",
      "Free Wi-Fi",
    ],
    highlights: [
      "Lake-facing cottage",
      "In-room dining service",
      "Complimentary mineral water",
      "Daily housekeeping",
    ],
    tag: "Fan Favourite",
    tagColor: "bg-rose-500",
  },
  {
    cottage_id: "green-dream-tiny-french",
    name: "Green Dream Tiny French",
    tagline: "Air-conditioned comfort meets lakeview bliss.",
    description:
      "Step into the Green Dream — a cool, air-conditioned haven with Pawna Lake framed through your window. This AC cottage includes laundry service, a private bathroom, and all the comfort you need for a refreshing retreat.",
    price: "6,507",
    priceNum: 6507,
    sleeps: 2,
    size: "9 m²",
    beds: "1 Queen Bed",
    ac: true,
    images: ["/img/img4.jpeg", "/img/img7.jpeg", "/img/img10.jpeg"],
    amenities: [
      "Lake View",
      "Air Conditioning",
      "Laundry",
      "Parking",
      "Free Wi-Fi",
      "Housekeeping",
    ],
    highlights: [
      "Room-controlled air conditioning",
      "Private bathroom with geyser",
      "Laundry service available",
      "Scenic Pawna Lake views",
    ],
    tag: "AC Comfort",
    tagColor: "bg-[#0F3433]",
  },
  {
    cottage_id: "cotton-candy-tiny-french",
    name: "Cotton Candy Tiny French",
    tagline: "Pastel-hued AC cottage with in-room dining.",
    description:
      "Light, airy, and utterly delightful — the Cotton Candy cottage brings together soft pastel interiors with the cool comfort of air conditioning. Enjoy in-room dining and daily housekeeping while Pawna Lake sparkles outside your window.",
    price: "6,507",
    priceNum: 6507,
    sleeps: 2,
    size: "9 m²",
    beds: "1 Queen Bed",
    ac: true,
    images: ["/img/img5.jpeg", "/img/img11.jpeg", "/img/img2.jpeg"],
    amenities: [
      "Lake View",
      "Air Conditioning",
      "In-room Dining",
      "Housekeeping",
      "Parking",
      "Free Wi-Fi",
    ],
    highlights: [
      "Room-controlled AC",
      "In-room dining service",
      "Daily housekeeping",
      "Lakeside setting",
    ],
    tag: "Most Popular",
    tagColor: "bg-[#E67E22]",
  },
  {
    cottage_id: "blueberry-bliss-tiny-french",
    name: "Blueberry Bliss Tiny French",
    tagline: "Cool AC retreat with a lake-facing balcony.",
    description:
      "Sink into the Blueberry Bliss — a breezy AC cottage where cool interiors meet breathtaking lake panoramas. A queen bed, private bathroom, and a serene balcony overlooking Pawna Lake make this cottage a guest favourite.",
    price: "6,507",
    priceNum: 6507,
    sleeps: 2,
    size: "9 m²",
    beds: "1 Queen Bed",
    ac: true,
    images: ["/img/img6.jpeg", "/img/img12.jpeg", "/img/img3.jpeg"],
    amenities: [
      "Lake View",
      "Air Conditioning",
      "Private Balcony",
      "Housekeeping",
      "Parking",
      "Free Wi-Fi",
    ],
    highlights: [
      "Private lake-facing balcony",
      "Room-controlled air conditioning",
      "Queen bed with premium linens",
      "Spectacular Pawna views",
    ],
    tag: "Lake Balcony",
    tagColor: "bg-blue-700",
  },
  {
    cottage_id: "amber-glow-tiny-french",
    name: "Amber Glow Tiny French",
    tagline: "Premium AC cottage with warm amber interiors.",
    description:
      "The Amber Glow is our most premium offering — a warm, AC-cooled sanctuary adorned with amber tones and natural textures. It features a queen bed, a sofa in select units, complimentary mineral water, and the finest lakeside views at the property.",
    price: "6,950",
    priceNum: 6950,
    sleeps: 2,
    size: "9 m²",
    beds: "1 Queen Bed",
    ac: true,
    images: ["/img/img7.jpeg", "/img/img13.jpeg", "/img/img4.jpeg"],
    amenities: [
      "Lake View",
      "Air Conditioning",
      "Sofa Lounge",
      "Mineral Water",
      "Parking",
      "Free Wi-Fi",
    ],
    highlights: [
      "Premium amber-toned interiors",
      "Sofa lounge (select units)",
      "Complimentary mineral water",
      "Best-in-property lake views",
    ],
    tag: "Premium",
    tagColor: "bg-amber-700",
  },
];

// ── Run ───────────────────────────────────────────────────────────────────────
async function seed() {
  try {
    console.log("🔗  Connecting to MongoDB…");
    await mongoose.connect(MONGODB_URI, { bufferCommands: false });
    console.log("✅  Connected!");

    console.log("🌱  Seeding cottages…");
    let inserted = 0;
    let skipped = 0;

    for (const data of cottages) {
      const existing = await Cottage.findOne({ cottage_id: data.cottage_id });
      if (existing) {
        console.log(`   ⏭  Skipped (already exists): ${data.name}`);
        skipped++;
      } else {
        await Cottage.create(data);
        console.log(`   ✅  Inserted: ${data.name}`);
        inserted++;
      }
    }

    console.log(`\n🎉  Done! Inserted: ${inserted}, Skipped: ${skipped}`);
  } catch (err) {
    console.error("❌  Seed failed:", err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log("🔌  Disconnected.");
  }
}

seed();
