export const IMAGE_FORMATS = ["image/png", "image/jpeg", "image/webp"] as const;
export type ImageFormat = (typeof IMAGE_FORMATS)[number];
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

export type ImageFileLike = { type: string; size: number };
export type ImageDimensions = { width: number; height: number };

export function validateImageFile(file: ImageFileLike): void {
  if (!IMAGE_FORMATS.includes(file.type as ImageFormat)) throw new Error("invalid_image_type");
  if (!Number.isFinite(file.size) || file.size <= 0) throw new Error("empty_image");
  if (file.size > MAX_IMAGE_BYTES) throw new Error("image_too_large");
}

export function validateQuality(value: number): void {
  if (!Number.isFinite(value) || value < 0.1 || value > 1) throw new Error("invalid_quality");
}

export function validateMaxDimension(value: number): void {
  if (!Number.isInteger(value) || value < 16 || value > 4096) throw new Error("invalid_dimension");
}

export function calculateDimensions(width: number, height: number, maxDimension: number): ImageDimensions {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) throw new Error("invalid_image");
  validateMaxDimension(maxDimension);
  const scale = Math.min(1, maxDimension / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

export function imageExtension(format: ImageFormat): string {
  if (format === "image/jpeg") return "jpg";
  if (format === "image/webp") return "webp";
  return "png";
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) throw new Error("invalid_bytes");
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
