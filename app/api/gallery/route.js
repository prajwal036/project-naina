import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/getServerSession";
import { deleteStorageFile } from "@/lib/supabase";
import { connectDB } from "@/lib/mongodb";
import GalleryImage from "@/models/GalleryImage";

/**
 * GET /api/gallery
 * Returns all gallery images stored in MongoDB (with metadata).
 * Public endpoint — no auth required.
 */
export async function GET() {
  try {
    await connectDB();
    const images = await GalleryImage.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, data: images });
  } catch (err) {
    console.error("[GET /api/gallery]", err);
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}

/**
 * POST /api/gallery  (Admin only)
 * Save image metadata to MongoDB after the file has been uploaded to Supabase.
 * Body: { title, description, category, url, path }
 */
export async function POST(req) {
  const { error, status } = await requireAdmin();
  if (error) return NextResponse.json({ error }, { status });

  try {
    await connectDB();
    const { title, description, category, url, path } = await req.json();

    if (!title || !category || !url || !path) {
      return NextResponse.json(
        { success: false, message: "title, category, url, and path are required" },
        { status: 400 }
      );
    }

    const image = await GalleryImage.create({
      title: title.trim(),
      description: description?.trim() || "",
      category,
      url,
      path,
    });

    return NextResponse.json({ success: true, data: image }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/gallery]", err);
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/gallery  (Admin only)
 * Removes the image from both MongoDB and Supabase Storage.
 * Body: { path: "gallery/filename.jpg" }
 */
export async function DELETE(req) {
  const { error, status } = await requireAdmin();
  if (error) return NextResponse.json({ error }, { status });

  try {
    await connectDB();
    const { path } = await req.json();

    if (!path) {
      return NextResponse.json(
        { success: false, message: "path is required" },
        { status: 400 }
      );
    }

    // Remove from MongoDB
    await GalleryImage.findOneAndDelete({ path });

    // Remove from Supabase Storage
    await deleteStorageFile(path);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[DELETE /api/gallery]", err);
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}
