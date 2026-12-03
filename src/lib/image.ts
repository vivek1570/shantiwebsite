/**
 * Shrinks a photo in the browser before uploading (phone photos are 3–6 MB;
 * after this they are ~200–400 KB), so uploads are quick and the site stays fast.
 * Returns base64 data (without the "data:" prefix).
 */
export async function resizeImage(file: File, maxSide = 1600, quality = 0.82): Promise<{ data: string; mimeType: string; name: string }> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser cannot process images.");
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  const dataUrl = canvas.toDataURL("image/jpeg", quality);
  const base = file.name.replace(/\.[^.]+$/, "").replace(/[^\w-]+/g, "-").slice(0, 60) || "photo";
  return { data: dataUrl.split(",")[1], mimeType: "image/jpeg", name: `${base}.jpg` };
}
