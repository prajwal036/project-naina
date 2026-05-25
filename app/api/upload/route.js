import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/getServerSession";
import { uploadToStorage, deleteStorageFile } from "@/lib/supabase";

/**
 * POST /api/upload  (Admin only)
 * Accepts multipart/form-data with:
 *   - file: the image file
 *   - folder: "gallery" | "cottages" (optional, defaults to "gallery")
 * Returns the public Supabase CDN URL and the storage path.
 */
export async function POST(req) {
  const { error, status } = await requireAdmin();
  if (error) return NextResponse.json({ error }, { status });

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const folder = formData.get("folder") || "gallery";

    if (!file || typeof file === "string") {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate a unique filename using timestamp + original name
    const ext = file.name.split(".").pop();
    const safeName = file.name
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-z0-9]/gi, "_")
      .toLowerCase();
    const fileName = `${safeName}_${Date.now()}.${ext}`;

    const url = await uploadToStorage(folder, fileName, buffer, file.type);

    return NextResponse.json({ success: true, url, path: `${folder}/${fileName}` });
  } catch (err) {
    console.error("[POST /api/upload]", err);
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/upload  (Admin only)
 * Body: { path: "cottages/image_123.jpg" }
 * Permanently removes the file from Supabase Storage.
 */
export async function DELETE(req) {
  const { error, status } = await requireAdmin();
  if (error) return NextResponse.json({ error }, { status });

  try {
    const { path } = await req.json();

    if (!path || typeof path !== "string") {
      return NextResponse.json({ error: "Missing or invalid path" }, { status: 400 });
    }

    await deleteStorageFile(path);
    return NextResponse.json({ success: true, message: `Deleted: ${path}` });
  } catch (err) {
    console.error("[DELETE /api/upload]", err);
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}
