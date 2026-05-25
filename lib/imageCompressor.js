/**
 * lib/imageCompressor.js
 *
 * Client-side image compression & resizing utility.
 * Uses `browser-image-compression` which leverages the browser Canvas API.
 *
 * The library is loaded via a dynamic import() so it is NEVER evaluated
 * during Next.js SSR / static prerender — only in the browser at runtime.
 *
 * Usage:
 *   import { compressImage } from "@/lib/imageCompressor";
 *   const compressed = await compressImage(file, "gallery");
 */

/**
 * Compression presets.
 * Tune these values to trade off quality vs. storage cost.
 *
 * @type {Record<string, object>}
 */
const PRESETS = {
  /**
   * Gallery images — displayed at up to 1920 px wide.
   * Target: ≤ 400 KB WebP
   */
  gallery: {
    maxSizeMB: 0.4,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    fileType: "image/webp",
    initialQuality: 0.82,
    preserveExif: false, // strip EXIF to avoid rotation quirks & save bytes
  },

  /**
   * Cottage images — hero / detail shots displayed at up to 2048 px.
   * Target: ≤ 500 KB WebP
   */
  cottages: {
    maxSizeMB: 0.5,
    maxWidthOrHeight: 2048,
    useWebWorker: true,
    fileType: "image/webp",
    initialQuality: 0.85,
    preserveExif: false,
  },
};

/**
 * Compress and resize a browser File object.
 *
 * @param {File} file        - The raw file from an <input type="file"> or drag-and-drop.
 * @param {"gallery"|"cottages"} [preset="gallery"] - Named compression preset.
 * @returns {Promise<File>}  - A compressed File with a `.webp` extension.
 *
 * @example
 *   const compressed = await compressImage(rawFile, "cottages");
 *   formData.append("file", compressed);
 */
export async function compressImage(file, preset = "gallery") {
  const options = PRESETS[preset] ?? PRESETS.gallery;

  try {
    // Dynamic import ensures this browser-only package is NEVER bundled into
    // the Next.js server runtime or evaluated during static prerendering.
    const { default: imageCompression } = await import("browser-image-compression");

    const originalSizeMB = (file.size / 1024 / 1024).toFixed(2);

    const compressedBlob = await imageCompression(file, options);

    const compressedSizeMB = (compressedBlob.size / 1024 / 1024).toFixed(2);
    const savings = (((file.size - compressedBlob.size) / file.size) * 100).toFixed(0);

    if (process.env.NODE_ENV !== "production") {
      console.info(
        `[compressImage] "${file.name}" | preset: ${preset} | ` +
          `${originalSizeMB} MB → ${compressedSizeMB} MB (${savings}% savings)`
      );
    }

    // Rename to .webp so the file system extension matches the MIME type
    const baseName = file.name.replace(/\.[^.]+$/, "");
    return new File([compressedBlob], `${baseName}.webp`, {
      type: "image/webp",
      lastModified: Date.now(),
    });
  } catch (err) {
    // Non-fatal: fall back to the original file rather than blocking the upload
    console.warn("[compressImage] Compression failed, using original file:", err?.message ?? err);
    return file;
  }
}
