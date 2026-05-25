"use client";

import { useState, useRef, useCallback } from "react";
import {
  X,
  ImagePlus,
  Upload,
  Loader,
  CheckCircle,
  AlertCircle,
  ChevronDown,
} from "lucide-react";
import { compressImage } from "@/lib/imageCompressor";

const CATEGORIES = [
  { value: "cottages", label: "Cottages" },
  { value: "restaurant", label: "Restaurant" },
  { value: "outdoor", label: "Outdoor" },
];

/**
 * @param {{ open: boolean, onClose: () => void, onUploaded: () => void }} props
 */
export default function UploadModal({ open, onClose, onUploaded }) {
  const [files, setFiles] = useState([]); // Array of { file, preview }
  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [progressMap, setProgressMap] = useState({}); // { index: { pct, status, error } }
  const [titleError, setTitleError] = useState(false);
  const [categoryError, setCategoryError] = useState(false);
  const fileRef = useRef(null);

  const reset = () => {
    setFiles([]);
    setCategory("");
    setTitle("");
    setDescription("");
    setDragOver(false);
    setSubmitting(false);
    setProgressMap({});
    setTitleError(false);
    setCategoryError(false);
  };

  const handleClose = () => {
    if (submitting) return;
    reset();
    onClose();
  };

  const addFiles = useCallback((incoming) => {
    const imgs = incoming.filter((f) => f.type.startsWith("image/"));
    if (!imgs.length) return;
    const newEntries = imgs.map((f) => ({
      file: f,
      preview: URL.createObjectURL(f),
    }));
    setFiles((prev) => [...prev, ...newEntries]);
  }, []);

  const handleFileInput = (e) => addFiles(Array.from(e.target.files || []));

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    addFiles(Array.from(e.dataTransfer.files));
  };

  const removeFile = (idx) => {
    setFiles((prev) => {
      URL.revokeObjectURL(prev[idx].preview);
      return prev.filter((_, i) => i !== idx);
    });
  };

  /**
   * Compress then upload a single file.
   * Progress phases: compressing (0%) → uploading (1-90%) → done (100%)
   */
  const uploadFileWithProgress = async (file, idx) => {
    // ── Phase 1: Compress ──────────────────────────────────────────────
    setProgressMap((prev) => ({
      ...prev,
      [idx]: { pct: 0, status: "compressing" },
    }));

    const compressed = await compressImage(file, "gallery");

    // ── Phase 2: Upload via XHR for real progress events ───────────────
    return new Promise((resolve, reject) => {
      const fd = new FormData();
      fd.append("file", compressed);
      fd.append("folder", "gallery");

      const xhr = new XMLHttpRequest();
      xhr.open("POST", "/api/upload");

      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          // Scale upload progress to 1–90% so 0% = compressing, 100% = done
          const pct = Math.max(1, Math.round((e.loaded / e.total) * 90));
          setProgressMap((prev) => ({
            ...prev,
            [idx]: { pct, status: "uploading" },
          }));
        }
      };

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          const data = JSON.parse(xhr.responseText);
          setProgressMap((prev) => ({
            ...prev,
            [idx]: { pct: 100, status: "done" },
          }));
          resolve(data); // { url, path }
        } else {
          setProgressMap((prev) => ({
            ...prev,
            [idx]: { pct: 0, status: "error", error: "Upload failed" },
          }));
          reject(new Error("Upload failed"));
        }
      };

      xhr.onerror = () => {
        setProgressMap((prev) => ({
          ...prev,
          [idx]: { pct: 0, status: "error", error: "Network error" },
        }));
        reject(new Error("Network error"));
      };

      xhr.send(fd);
    });
  };

  const handleSubmit = async () => {
    // Validate
    let valid = true;
    if (!title.trim()) { setTitleError(true); valid = false; }
    if (!category) { setCategoryError(true); valid = false; }
    if (!files.length) return;
    if (!valid) return;

    setSubmitting(true);

    // Initialise all progress bars
    const init = {};
    files.forEach((_, i) => { init[i] = { pct: 0, status: "uploading" }; });
    setProgressMap(init);

    let allOk = true;

    for (let i = 0; i < files.length; i++) {
      try {
        const { url, path } = await uploadFileWithProgress(files[i].file, i);

        // Save metadata to MongoDB
        await fetch("/api/gallery", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: title.trim(), description: description.trim(), category, url, path }),
        });
      } catch {
        allOk = false;
      }
    }

    setSubmitting(false);
    if (allOk) {
      await new Promise((r) => setTimeout(r, 600)); // brief "done" flash
      onUploaded();
      reset();
      onClose();
    }
  };

  if (!open) return null;

  const allDone = Object.values(progressMap).every((p) => p.status === "done");

  return (
    // Backdrop
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)" }}
    >
      {/* Modal card */}
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl flex flex-col gap-0"
        style={{
          background: "linear-gradient(145deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-white/[0.06]">
          <div>
            <h2 className="text-white text-lg font-bold tracking-tight">Upload Images</h2>
            <p className="text-white/40 text-xs mt-0.5">Add photos to the gallery with metadata</p>
          </div>
          <button
            onClick={handleClose}
            disabled={submitting}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white/50 hover:text-white transition-all disabled:opacity-40"
          >
            <X size={16} />
          </button>
        </div>

        <div className="px-6 py-5 flex flex-col gap-6">
          {/* ── Drop zone ──────────────────────────────────── */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => !submitting && fileRef.current?.click()}
            className={`relative border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-200 ${
              dragOver
                ? "border-amber-400/70 bg-amber-500/[0.07]"
                : "border-white/[0.08] bg-white/[0.02] hover:border-white/[0.14] hover:bg-white/[0.04]"
            } ${submitting ? "pointer-events-none opacity-60" : ""}`}
          >
            <div className="w-12 h-12 rounded-2xl bg-white/[0.06] flex items-center justify-center">
              <ImagePlus size={22} className={dragOver ? "text-amber-400" : "text-white/30"} />
            </div>
            <p className="text-white/60 text-sm font-medium">
              {dragOver ? "Drop images here" : "Drag & drop or click to browse"}
            </p>
            <p className="text-white/25 text-xs">PNG · JPG · WEBP · Auto-compressed &amp; converted to WebP</p>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileInput}
              className="hidden"
            />
          </div>

          {/* ── Thumbnail previews ──────────────────────────── */}
          {files.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {files.map(({ preview }, idx) => {
                const prog = progressMap[idx];
                return (
                  <div
                    key={idx}
                    className="relative w-20 h-20 rounded-xl overflow-hidden bg-white/[0.04] flex-shrink-0 group"
                    style={{ border: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={preview}
                      alt=""
                      className="w-full h-full object-cover"
                    />

                    {/* Progress overlay */}
                    {prog && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70">
                        {prog.status === "done" ? (
                          <CheckCircle size={22} className="text-emerald-400" />
                        ) : prog.status === "error" ? (
                          <AlertCircle size={22} className="text-red-400" />
                        ) : (
                          <>
                            <Loader size={16} className="text-amber-400 animate-spin mb-1" />
                            <span className="text-white text-[10px] font-semibold text-center px-1">
                              {prog.status === "compressing" ? "Compressing" : `${prog.pct}%`}
                            </span>
                            {/* mini progress bar */}
                            {prog.status !== "compressing" && (
                              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
                                <div
                                  className="h-full bg-amber-400 transition-all duration-200"
                                  style={{ width: `${prog.pct}%` }}
                                />
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    )}

                    {/* Remove button — hidden during upload */}
                    {!submitting && (
                      <button
                        onClick={(e) => { e.stopPropagation(); removeFile(idx); }}
                        className="absolute top-1 right-1 w-5 h-5 bg-black/60 hover:bg-red-500 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <X size={10} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* ── Metadata form ──────────────────────────────── */}
          <div className="flex flex-col gap-4">
            {/* Category */}
            <div className="flex flex-col gap-1.5">
              <label className="text-white/60 text-xs font-semibold uppercase tracking-wider">
                Category <span className="text-amber-400">*</span>
              </label>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => { setCategory(e.target.value); setCategoryError(false); }}
                  disabled={submitting}
                  className={`w-full appearance-none rounded-xl px-4 py-3 pr-10 text-sm text-white bg-white/[0.06] border transition-all outline-none disabled:opacity-50 ${
                    categoryError
                      ? "border-red-400/70 focus:border-red-400"
                      : "border-white/[0.08] focus:border-amber-400/60"
                  }`}
                  style={{ background: "rgba(255,255,255,0.05)" }}
                >
                  <option value="" disabled className="bg-[#1a1a2e] text-white/50">
                    Select a category…
                  </option>
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value} className="bg-[#1a1a2e] text-white">
                      {c.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={15}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none"
                />
              </div>
              {categoryError && (
                <p className="text-red-400 text-xs">Please select a category.</p>
              )}
            </div>

            {/* Title */}
            <div className="flex flex-col gap-1.5">
              <label className="text-white/60 text-xs font-semibold uppercase tracking-wider">
                Title <span className="text-amber-400">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Lakeside Sunrise"
                value={title}
                onChange={(e) => { setTitle(e.target.value); setTitleError(false); }}
                disabled={submitting}
                maxLength={100}
                className={`w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 border outline-none transition-all disabled:opacity-50 ${
                  titleError
                    ? "border-red-400/70 focus:border-red-400"
                    : "border-white/[0.08] focus:border-amber-400/60"
                }`}
                style={{ background: "rgba(255,255,255,0.05)" }}
              />
              {titleError && (
                <p className="text-red-400 text-xs">Title is required.</p>
              )}
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5">
              <label className="text-white/60 text-xs font-semibold uppercase tracking-wider">
                Description{" "}
                <span className="text-white/30 normal-case font-normal">(optional)</span>
              </label>
              <textarea
                placeholder="A brief caption or note about this image…"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={submitting}
                rows={3}
                maxLength={300}
                className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 border border-white/[0.08] focus:border-amber-400/60 outline-none transition-all resize-none disabled:opacity-50"
                style={{ background: "rgba(255,255,255,0.05)" }}
              />
            </div>
          </div>

          {/* ── Overall progress bar (visible during upload) ── */}
          {submitting && files.length > 0 && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs text-white/40">
                <span>
                  {allDone
                    ? "All images uploaded!"
                    : `Uploading ${Object.values(progressMap).filter((p) => p.status === "done").length} / ${files.length}…`}
                </span>
                <span>
                  {Math.round(
                    Object.values(progressMap).reduce((sum, p) => sum + (p.pct || 0), 0) /
                      Math.max(files.length, 1)
                  )}
                  %
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-300"
                  style={{
                    width: `${
                      Object.values(progressMap).reduce((sum, p) => sum + (p.pct || 0), 0) /
                      Math.max(files.length, 1)
                    }%`,
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 px-6 py-5 border-t border-white/[0.06]">
          <span className="text-white/30 text-xs">
            {files.length > 0
              ? `${files.length} image${files.length !== 1 ? "s" : ""} selected`
              : "No images selected"}
          </span>
          <div className="flex gap-2">
            <button
              onClick={handleClose}
              disabled={submitting}
              className="px-4 py-2.5 rounded-xl text-sm text-white/60 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] transition-all disabled:opacity-40"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting || files.length === 0}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-black bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              {submitting ? (
                <>
                  <Loader size={14} className="animate-spin" />
                  Uploading…
                </>
              ) : (
                <>
                  <Upload size={14} />
                  Upload {files.length > 0 ? `${files.length} Image${files.length !== 1 ? "s" : ""}` : "Images"}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
