"use client";

import { useEffect, useState, useCallback } from "react";
import { Upload, Trash2, Loader, RefreshCw, Tag } from "lucide-react";
import UploadModal from "./UploadModal";

const CATEGORY_COLORS = {
  cottages: { bg: "bg-amber-500/20", text: "text-amber-300", dot: "bg-amber-400" },
  restaurant: { bg: "bg-rose-500/20", text: "text-rose-300", dot: "bg-rose-400" },
  outdoor: { bg: "bg-emerald-500/20", text: "text-emerald-300", dot: "bg-emerald-400" },
};

export default function GalleryPage() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [filter, setFilter] = useState("all");

  const fetchImages = useCallback(() => {
    setLoading(true);
    fetch("/api/gallery")
      .then((r) => r.json())
      .then((d) => {
        setImages(d.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  const handleDelete = async (img) => {
    if (!confirm(`Delete "${img.title}"?`)) return;
    setDeleting(img.path);
    await fetch("/api/gallery", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: img.path }),
    });
    setDeleting(null);
    fetchImages();
  };

  const filtered =
    filter === "all" ? images : images.filter((img) => img.category === filter);

  const counts = {
    all: images.length,
    cottages: images.filter((i) => i.category === "cottages").length,
    restaurant: images.filter((i) => i.category === "restaurant").length,
    outdoor: images.filter((i) => i.category === "outdoor").length,
  };

  return (
    <>
      <UploadModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onUploaded={fetchImages}
      />

      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* ── Header ─────────────────────────────────────── */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-white text-2xl font-bold">Gallery</h1>
            <p className="text-white/40 text-sm mt-1">
              {images.length} image{images.length !== 1 ? "s" : ""} across all categories
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={fetchImages}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-white/60 hover:text-white transition-colors"
            >
              <RefreshCw size={15} />
            </button>
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
            >
              <Upload size={15} />
              Upload Images
            </button>
          </div>
        </div>

        {/* ── Drop-zone / CTA ────────────────────────────── */}
        <div
          onClick={() => setModalOpen(true)}
          className="relative border-2 border-dashed rounded-2xl p-6 sm:p-10 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-200 border-white/[0.08] bg-white/[0.02] hover:border-amber-400/40 hover:bg-amber-500/[0.04]"
        >
          <div className="w-14 h-14 rounded-2xl bg-white/[0.05] flex items-center justify-center">
            <Upload size={22} className="text-white/30" />
          </div>
          <div className="text-center">
            <p className="text-white/60 text-sm font-medium">Click to upload images</p>
            <p className="text-white/30 text-xs mt-1">
              Supports PNG, JPG, WEBP · Assign category, title & description
            </p>
          </div>
        </div>

        {/* ── Category filter tabs ────────────────────────── */}
        {!loading && images.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {[
              { key: "all", label: "All" },
              { key: "cottages", label: "Cottages" },
              { key: "restaurant", label: "Restaurant" },
              { key: "outdoor", label: "Outdoor" },
            ].map(({ key, label }) => {
              const active = filter === key;
              const col = CATEGORY_COLORS[key];
              return (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    active
                      ? key === "all"
                        ? "bg-white/[0.12] text-white"
                        : `${col.bg} ${col.text}`
                      : "bg-white/[0.04] text-white/40 hover:bg-white/[0.08] hover:text-white/70"
                  }`}
                >
                  {key !== "all" && col && (
                    <span className={`w-1.5 h-1.5 rounded-full ${col.dot}`} />
                  )}
                  {label}
                  <span
                    className={`ml-0.5 px-1.5 py-0.5 rounded-md text-[10px] ${
                      active ? "bg-white/10" : "bg-white/[0.05]"
                    }`}
                  >
                    {counts[key]}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* ── Gallery grid ──────────────────────────────── */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="aspect-square rounded-2xl bg-white/[0.04] animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-white/20 text-sm">
            {images.length === 0
              ? "No images uploaded yet. Click above to add some!"
              : `No images in the "${filter}" category.`}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filtered.map((img) => {
              const col = CATEGORY_COLORS[img.category] || CATEGORY_COLORS.outdoor;
              return (
                <div
                  key={img.path}
                  className="relative group aspect-square rounded-2xl overflow-hidden bg-white/[0.04]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Category badge (always visible) */}
                  <div className="absolute top-2 left-2">
                    <span
                      className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wide ${col.bg} ${col.text} backdrop-blur-sm`}
                    >
                      <span className={`w-1 h-1 rounded-full ${col.dot}`} />
                      {img.category}
                    </span>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3">
                    {/* Delete button */}
                    <div className="flex justify-end">
                      {deleting === img.path ? (
                        <div className="w-8 h-8 flex items-center justify-center">
                          <Loader size={16} className="text-white animate-spin" />
                        </div>
                      ) : (
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDelete(img); }}
                          className="w-8 h-8 bg-red-500/80 hover:bg-red-500 rounded-full flex items-center justify-center text-white transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>

                    {/* Title + description */}
                    <div>
                      <p className="text-white text-xs font-semibold leading-snug line-clamp-2">
                        {img.title}
                      </p>
                      {img.description && (
                        <p className="text-white/50 text-[10px] mt-0.5 line-clamp-2">
                          {img.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
