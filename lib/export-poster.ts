import type { PosterDesign, PosterElement } from "@/lib/design";

function roundedRect(ctx: CanvasRenderingContext2D, element: PosterElement): void {
  const x = element.x - element.width / 2;
  const y = element.y - element.height / 2;
  const radius = Math.min(element.borderRadius ?? 0, element.width / 2, element.height / 2);
  ctx.beginPath();
  ctx.roundRect(x, y, element.width, element.height, radius);
  ctx.fill();
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  for (const paragraph of text.split("\n")) {
    const words = paragraph.split(/\s+/);
    let line = "";
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(candidate).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    lines.push(line);
  }
  return lines;
}

async function drawElement(ctx: CanvasRenderingContext2D, element: PosterElement): Promise<void> {
  ctx.save();
  ctx.translate(element.x, element.y);
  ctx.rotate(element.rotation * Math.PI / 180);
  ctx.globalAlpha = element.opacity ?? 1;
  ctx.translate(-element.x, -element.y);
  if (element.type === "shape") {
    ctx.fillStyle = element.backgroundColor ?? "#ffffff";
    roundedRect(ctx, element);
  } else if (element.type === "text" || element.type === "emoji") {
    const size = element.fontSize ?? 64;
    ctx.font = `${element.fontWeight ?? 700} ${size}px ${element.fontFamily ?? "Arial, sans-serif"}`;
    ctx.fillStyle = element.color ?? "#ffffff";
    ctx.textAlign = element.align ?? "center";
    ctx.textBaseline = "middle";
    const x = element.align === "left" ? element.x - element.width / 2 : element.align === "right" ? element.x + element.width / 2 : element.x;
    if (element.type === "emoji") {
      ctx.fillText(element.text ?? "", element.x, element.y);
    } else {
      const lines = wrapText(ctx, element.text ?? "", element.width);
      const lineHeight = size * 1.15;
      const startY = element.y - (lines.length - 1) * lineHeight / 2;
      lines.forEach((line, index) => ctx.fillText(line, x, startY + index * lineHeight, element.width));
    }
  } else if (element.src) {
    const image = new Image();
    image.src = element.src;
    await image.decode();
    ctx.drawImage(image, element.x - element.width / 2, element.y - element.height / 2, element.width, element.height);
  }
  ctx.restore();
}

export async function renderPoster(design: PosterDesign, format: "png" | "jpg"): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = design.width;
  canvas.height = design.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas_unavailable");
  if (!(format === "png" && design.background.transparent)) {
    const angle = design.background.angle * Math.PI / 180;
    const x = Math.cos(angle) * design.width / 2;
    const y = Math.sin(angle) * design.height / 2;
    const gradient = ctx.createLinearGradient(design.width / 2 - x, design.height / 2 - y, design.width / 2 + x, design.height / 2 + y);
    gradient.addColorStop(0, design.background.from);
    gradient.addColorStop(1, design.background.to);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, design.width, design.height);
  }
  for (const element of design.elements) await drawElement(ctx, element);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("export_failed")), format === "png" ? "image/png" : "image/jpeg", 0.92);
  });
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
