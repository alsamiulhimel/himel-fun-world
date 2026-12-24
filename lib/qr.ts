export const QR_ERROR_CORRECTION_LEVELS = ["L", "M", "Q", "H"] as const;
export type QrErrorCorrectionLevel = (typeof QR_ERROR_CORRECTION_LEVELS)[number];

export const MAX_QR_TEXT_LENGTH = 2000;
export const MIN_QR_SIZE = 128;
export const MAX_QR_SIZE = 1024;
export const MAX_QR_MARGIN = 8;

export function normalizeQrText(value: string): string {
  const text = value.trim();
  if (!text) throw new Error("qr_text_required");
  if (Array.from(text).length > MAX_QR_TEXT_LENGTH) throw new Error("qr_text_too_long");
  return text;
}

export function validateQrSize(value: number): void {
  if (!Number.isInteger(value) || value < MIN_QR_SIZE || value > MAX_QR_SIZE) throw new Error("invalid_qr_size");
}

export function validateQrMargin(value: number): void {
  if (!Number.isInteger(value) || value < 0 || value > MAX_QR_MARGIN) throw new Error("invalid_qr_margin");
}

export function validateQrErrorCorrection(value: string): asserts value is QrErrorCorrectionLevel {
  if (!QR_ERROR_CORRECTION_LEVELS.includes(value as QrErrorCorrectionLevel)) throw new Error("invalid_qr_error_correction");
}
