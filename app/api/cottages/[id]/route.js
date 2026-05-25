import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Cottage from "@/models/Cottage";
import mongoose from "mongoose";
import { requireAdmin } from "@/lib/getServerSession";

/**
 * GET /api/cottages/:id
 *
 * Accepts either:
 *   - MongoDB ObjectId  → /api/cottages/664f1a2b3c4d5e6f7a8b9c0d
 *   - Human-readable slug → /api/cottages/buttercup-tiny-french
 */
export async function GET(_req, { params }) {
  try {
    await connectDB();

    const { id } = params;

    // Build query: try ObjectId first, fall back to cottage_id slug
    let cottage;
    if (mongoose.Types.ObjectId.isValid(id)) {
      cottage = await Cottage.findById(id).lean();
    }

    // If not found by ObjectId (or id wasn't a valid ObjectId), try slug
    if (!cottage) {
      cottage = await Cottage.findOne({
        cottage_id: id.toLowerCase(),
        isActive: true,
      }).lean();
    }

    if (!cottage) {
      return NextResponse.json(
        { success: false, message: "Cottage not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: cottage },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GET /api/cottages/:id]", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch cottage" },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/cottages/:id  (Admin only)
 * Update any fields of a cottage.
 */
export async function PUT(req, { params }) {
  const { error, status } = await requireAdmin();
  if (error) return NextResponse.json({ error }, { status });

  try {
    await connectDB();
    const body = await req.json();
    const cottage = await Cottage.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true,
    }).lean();
    if (!cottage)
      return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true, data: cottage });
  } catch (err) {
    console.error("[PUT /api/cottages/:id]", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}

/**
 * DELETE /api/cottages/:id  (Admin only)
 * Soft-delete by setting isActive: false, or hard delete.
 */
export async function DELETE(_req, { params }) {
  const { error, status } = await requireAdmin();
  if (error) return NextResponse.json({ error }, { status });

  try {
    await connectDB();
    // Soft delete — keeps the document but hides it from public API
    const cottage = await Cottage.findByIdAndUpdate(
      params.id,
      { isActive: false },
      { new: true }
    ).lean();
    if (!cottage)
      return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true, message: "Cottage deactivated" });
  } catch (err) {
    console.error("[DELETE /api/cottages/:id]", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}

