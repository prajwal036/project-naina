"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { Save, ArrowLeft, Trash2, Upload, X, Plus, Loader } from "lucide-react";
import Link from "next/link";
import { compressImage } from "@/lib/imageCompressor";

const EMPTY_COTTAGE = {
  cottage_id: "",
  name: "",
  tagline: "",
  description: "",
  tag: "",
  tagColor: "",
  price: "",
  priceNum: "",
  sleeps: 2,
  size: "",
  beds: "",
  ac: false,
  amenities: [],
  highlights: [],
  images: [],
  isActive: true,
};

function InputField({ label, name, value, onChange, type = "text", textarea = false }) {
  const commonClass =
    "w-full bg-[#141418] border border-white/[0.06] text-white text-sm placeholder:text-white/25 rounded-xl px-4 py-2.5 focus:outline-none focus:border-amber-500/50 transition-colors";
  return (
    <div className="space-y-1.5">
      <label className="text-white/50 text-xs font-medium uppercase tracking-wide">{label}</label>
      {textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          rows={3}
          className={commonClass + " resize-none"}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className={commonClass}
        />
      )}
    </div>
  );
}

function TagList({ label, items, onChange }) {
  const [input, setInput] = useState("");

  const add = () => {
    const trimmed = input.trim();
    if (trimmed && !items.includes(trimmed)) {
      onChange([...items, trimmed]);
    }
    setInput("");
  };

  const remove = (item) => onChange(items.filter((i) => i !== item));

  return (
    <div className="space-y-2">
      <label className="text-white/50 text-xs font-medium uppercase tracking-wide">{label}</label>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="flex items-center gap-1.5 text-xs text-white/70 bg-white/[0.07] px-3 py-1 rounded-full"
          >
            {item}
            <button
              type="button"
              onClick={() => remove(item)}
              className="text-white/30 hover:text-white"
            >
              <X size={10} />
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())}
          placeholder={`Add ${label.toLowerCase()}...`}
          className="flex-1 bg-[#141418] border border-white/[0.06] text-white text-sm placeholder:text-white/25 rounded-xl px-4 py-2 focus:outline-none focus:border-amber-500/50 transition-colors"
        />
        <button
          type="button"
          onClick={add}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-white/60 hover:text-white transition-colors"
        >
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}

/**
 * Normalise an image entry to { url, path }.
 * - New uploads already arrive as { url, path } from the API.
 * - Legacy entries loaded from MongoDB are plain URL strings.
 *   We derive the storage path by stripping the CDN prefix so we
 *   can still call DELETE /api/upload on them.
 */
function normalizeImage(entry) {
  if (typeof entry === "object" && entry !== null && entry.url) return entry;

  const url = String(entry);
  // Extract everything after "/object/public/<bucket>/"
  const match = url.match(/\/object\/public\/[^/]+\/(.+)$/);
  const path = match ? match[1] : null; // null = can't derive path (external URL)
  return { url, path };
}

export default function CottageEditPage() {
  const { id } = useParams();
  const router = useRouter();
  const isNew = id === "new";

  const [form, setForm] = useState(EMPTY_COTTAGE);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [compressing, setCompressing] = useState(false);
  // Track which image URLs are currently being deleted (per-image spinner)
  const [deletingUrls, setDeletingUrls] = useState(new Set());
  const fileRef = useRef(null);

  useEffect(() => {
    if (!isNew) {
      fetch(`/api/cottages/${id}`)
        .then((r) => r.json())
        .then((d) => {
          if (d.success) {
            const raw = d.data;
            // Normalize images: DB stores plain URL strings, we work with {url, path} internally
            const images = (raw.images || []).map(normalizeImage);
            setForm({ ...EMPTY_COTTAGE, ...raw, images });
          }
          setLoading(false);
        });
    }
  }, [id, isNew]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const url = isNew ? "/api/cottages" : `/api/cottages/${id}`;
    const method = isNew ? "POST" : "PUT";

    const payload = {
      ...form,
      priceNum: Number(form.priceNum),
      sleeps: Number(form.sleeps),
      // Serialize back to plain URL strings for Mongoose (schema expects [String])
      images: form.images.map((img) => img.url),
    };

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setSaving(false);

    if (data.success) {
      router.push("/dashboard/cottages");
    } else {
      alert(data.message || "Error saving cottage");
    }
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    // Reset file input so the same file can be re-selected if needed
    if (fileRef.current) fileRef.current.value = "";

    // ── Phase 1: Compress all selected files client-side ───────────────
    setCompressing(true);
    const compressedFiles = await Promise.all(
      files.map((f) => compressImage(f, "cottages"))
    );
    setCompressing(false);

    // ── Phase 2: Upload compressed files to Supabase via /api/upload ───
    setUploading(true);
    const newImages = [];

    for (const file of compressedFiles) {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "cottages");

      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      // Store both url and storage path so we can delete from Supabase later
      if (data.url) newImages.push({ url: data.url, path: data.path || null });
    }

    setForm((prev) => ({ ...prev, images: [...prev.images, ...newImages] }));
    setUploading(false);
  };

  /**
   * Remove an image:
   * 1. Immediately hit DELETE /api/upload to purge it from Supabase Storage.
   * 2. Remove it from local state regardless of the API result so the UI stays
   *    responsive. Any storage errors are logged non-blocking.
   */
  const removeImage = async (imgEntry) => {
    const { url, path } = imgEntry;

    // Mark as deleting for per-image spinner feedback
    setDeletingUrls((prev) => new Set(prev).add(url));

    // Best-effort: delete from Supabase Storage (fire-and-forget on error)
    if (path) {
      try {
        const res = await fetch("/api/upload", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path }),
        });
        const data = await res.json();
        if (!data.success) {
          console.warn("[removeImage] Storage delete failed:", data.message);
        }
      } catch (err) {
        console.error("[removeImage] Network error during storage delete:", err);
      }
    } else {
      console.warn("[removeImage] No storage path for URL, skipping storage delete:", url);
    }

    // Always remove from UI state
    setForm((prev) => ({ ...prev, images: prev.images.filter((img) => img.url !== url) }));
    setDeletingUrls((prev) => { const s = new Set(prev); s.delete(url); return s; });
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/dashboard/cottages"
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-white/60 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} />
        </Link>
        <div>
          <h1 className="text-white text-2xl font-bold">
            {isNew ? "Add New Cottage" : `Edit: ${form.name || "Cottage"}`}
          </h1>
          <p className="text-white/40 text-sm mt-0.5">
            {isNew ? "Fill in all fields to create a new cottage." : "Update cottage details and images."}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <section className="bg-[#1a1a20] border border-white/[0.06] rounded-2xl p-6 space-y-4">
          <h2 className="text-white font-semibold text-sm">Basic Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField label="Name" name="name" value={form.name} onChange={handleChange} />
            <InputField label="Slug (cottage_id)" name="cottage_id" value={form.cottage_id} onChange={handleChange} />
            <InputField label="Tagline" name="tagline" value={form.tagline} onChange={handleChange} />
            <InputField label="Tag Label (e.g. Best Value)" name="tag" value={form.tag} onChange={handleChange} />
          </div>
          <InputField label="Description" name="description" value={form.description} onChange={handleChange} textarea />
        </section>

        {/* Pricing & Specs */}
        <section className="bg-[#1a1a20] border border-white/[0.06] rounded-2xl p-6 space-y-4">
          <h2 className="text-white font-semibold text-sm">Pricing & Specs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <InputField label="Price (display, e.g. 5,027)" name="price" value={form.price} onChange={handleChange} />
            <InputField label="Price (numeric, INR)" name="priceNum" value={form.priceNum} onChange={handleChange} type="number" />
            <InputField label="Sleeps" name="sleeps" value={form.sleeps} onChange={handleChange} type="number" />
            <InputField label="Size (e.g. 9 m²)" name="size" value={form.size} onChange={handleChange} />
            <InputField label="Beds (e.g. 1 Queen)" name="beds" value={form.beds} onChange={handleChange} />
            <div className="space-y-1.5">
              <label className="text-white/50 text-xs font-medium uppercase tracking-wide">AC</label>
              <div className="flex items-center gap-3 h-10">
                <input
                  type="checkbox"
                  name="ac"
                  checked={form.ac}
                  onChange={handleChange}
                  id="ac-toggle"
                  className="w-4 h-4 accent-amber-500"
                />
                <label htmlFor="ac-toggle" className="text-white/70 text-sm">
                  Air Conditioned
                </label>
              </div>
            </div>
          </div>
        </section>

        {/* Amenities & Highlights */}
        <section className="bg-[#1a1a20] border border-white/[0.06] rounded-2xl p-6 space-y-6">
          <h2 className="text-white font-semibold text-sm">Features</h2>
          <TagList
            label="Amenities"
            items={form.amenities}
            onChange={(v) => setForm((p) => ({ ...p, amenities: v }))}
          />
          <TagList
            label="Highlights"
            items={form.highlights}
            onChange={(v) => setForm((p) => ({ ...p, highlights: v }))}
          />
        </section>

        {/* Images */}
        <section className="bg-[#1a1a20] border border-white/[0.06] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-white font-semibold text-sm">Images</h2>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading || compressing}
              className="flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300 disabled:opacity-50 transition-colors"
            >
              {compressing ? (
                <><Loader size={14} className="animate-spin" /> Compressing…</>
              ) : uploading ? (
                <><Loader size={14} className="animate-spin" /> Uploading…</>
              ) : (
                <><Upload size={14} /> Upload Images</>
              )}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {form.images.map((img, i) => {
              const isDeleting = deletingUrls.has(img.url);
              return (
                <div key={img.url || i} className="relative group aspect-video rounded-xl overflow-hidden bg-white/[0.04]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.url} alt="" className="w-full h-full object-cover" />

                  {/* Per-image deleting overlay */}
                  {isDeleting && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <Loader size={16} className="animate-spin text-white" />
                    </div>
                  )}

                  {!isDeleting && (
                    <button
                      type="button"
                      onClick={() => removeImage(img)}
                      className="absolute top-1.5 right-1.5 w-6 h-6 bg-black/60 hover:bg-red-500/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                    >
                      <X size={10} className="text-white" />
                    </button>
                  )}

                  {i === 0 && !isDeleting && (
                    <span className="absolute bottom-1.5 left-1.5 text-[9px] bg-amber-500/80 text-black px-1.5 py-0.5 rounded font-bold">
                      COVER
                    </span>
                  )}
                </div>
              );
            })}

            {/* Drop zone */}
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="aspect-video rounded-xl border-2 border-dashed border-white/10 hover:border-amber-500/30 flex items-center justify-center text-white/20 hover:text-amber-400/60 transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>
        </section>

        {/* Status + Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/[0.06] pt-6">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="isActive"
              name="isActive"
              checked={form.isActive}
              onChange={handleChange}
              className="w-4 h-4 accent-amber-500"
            />
            <label htmlFor="isActive" className="text-white/60 text-sm">Active (visible to public)</label>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {!isNew && (
              <button
                type="button"
                onClick={async () => {
                  if (!confirm("Deactivate this cottage?")) return;
                  await fetch(`/api/cottages/${id}`, { method: "DELETE" });
                  router.push("/dashboard/cottages");
                }}
                className="flex items-center justify-center gap-2 text-sm text-red-400 hover:text-red-300 bg-red-500/[0.08] hover:bg-red-500/15 px-4 py-2.5 rounded-xl transition-colors w-full sm:w-auto"
              >
                <Trash2 size={14} /> Deactivate
              </button>
            )}
            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 text-sm font-semibold text-black bg-amber-500 hover:bg-amber-400 disabled:opacity-60 px-6 py-2.5 rounded-xl transition-colors w-full sm:w-auto"
            >
              {saving ? (
                <><Loader size={14} className="animate-spin" /> Saving…</>
              ) : (
                <><Save size={14} /> {isNew ? "Create Cottage" : "Save Changes"}</>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
