import { calculateDimensions, imageExtension, validateImageFile, validateMaxDimension, validateQuality, type ImageFormat } from "@/lib/image";

export type ConvertedImage = {
  blob: Blob;
  width: number;
  height: number;
  extension: string;
};

async function loadImage(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function convertImage(file: File, format: ImageFormat, quality: number, maxDimension: number): Promise<ConvertedImage> {
  validateImageFile(file);
  validateQuality(quality);
  validateMaxDimension(maxDimension);
  const image = await loadImage(file);
  const dimensions = calculateDimensions(image.naturalWidth, image.naturalHeight, maxDimension);
  const canvas = document.createElement("canvas");
  canvas.width = dimensions.width;
  canvas.height = dimensions.height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas_unavailable");
  if (format === "image/jpeg") {
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((result) => result ? resolve(result) : reject(new Error("image_conversion_failed")), format, quality);
  });
  return { blob, ...dimensions, extension: imageExtension(format) };
}
