import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

let supabaseAdminInstance = null;

/**
 * Lazily gets or initializes the Supabase admin client.
 * Returns a mock fallback if env vars are missing/invalid to prevent Next.js build crashes.
 */
export function getSupabaseAdmin() {
  if (supabaseAdminInstance) return supabaseAdminInstance;

  const isInvalidUrl = !supabaseUrl || !supabaseUrl.startsWith("http") || supabaseUrl.includes("placeholder");
  const isInvalidKey = !supabaseServiceKey || supabaseServiceKey.includes("placeholder");

  if (isInvalidUrl || isInvalidKey) {
    // Return mock client for build steps or unconfigured environments
    return {
      storage: {
        from: (bucket) => ({
          upload: async (path, body, options) => ({
            data: { path },
            error: null,
          }),
          list: async (folder, options) => ({
            data: [],
            error: null,
          }),
          remove: async (paths) => ({
            data: paths,
            error: null,
          }),
          getPublicUrl: (path) => ({
            data: { publicUrl: `https://placeholder-cdn.supabase.co/storage/v1/object/public/${bucket}/${path}` },
          }),
        }),
      },
    };
  }

  supabaseAdminInstance = createClient(supabaseUrl, supabaseServiceKey, {
    auth: { persistSession: false },
  });
  return supabaseAdminInstance;
}

const BUCKET = process.env.SUPABASE_STORAGE_BUCKET || "dreamland";

/**
 * Upload a file buffer/blob to Supabase Storage.
 * @param {string} folder - e.g. "cottages", "gallery"
 * @param {string} fileName - unique file name
 * @param {Buffer|Blob|ArrayBuffer} fileBody
 * @param {string} contentType - MIME type
 * @returns {string} public CDN URL
 */
export async function uploadToStorage(folder, fileName, fileBody, contentType) {
  const path = `${folder}/${fileName}`;
  const admin = getSupabaseAdmin();

  const { error } = await admin.storage
    .from(BUCKET)
    .upload(path, fileBody, {
      contentType,
      upsert: true,
    });

  if (error) throw new Error(`Supabase upload error: ${error.message}`);

  const { data } = admin.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

/**
 * List all files in a folder within the bucket.
 * @param {string} folder
 * @returns {Array<{name: string, url: string}>}
 */
export async function listStorageFiles(folder) {
  const admin = getSupabaseAdmin();
  const { data, error } = await admin.storage
    .from(BUCKET)
    .list(folder, { sortBy: { column: "created_at", order: "desc" } });

  if (error) throw new Error(`Supabase list error: ${error.message}`);

  return (data || []).map((file) => {
    const { data: urlData } = admin.storage
      .from(BUCKET)
      .getPublicUrl(`${folder}/${file.name}`);
    return { name: file.name, url: urlData.publicUrl, path: `${folder}/${file.name}` };
  });
}

/**
 * Delete a file from Supabase Storage.
 * @param {string} path - full path e.g. "gallery/image.jpg"
 */
export async function deleteStorageFile(path) {
  const admin = getSupabaseAdmin();
  const { error } = await admin.storage.from(BUCKET).remove([path]);
  if (error) throw new Error(`Supabase delete error: ${error.message}`);
}
