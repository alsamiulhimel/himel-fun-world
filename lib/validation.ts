export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ValidationResult = { success: true } | { success: false; error: string };

export function validateEmail(email: unknown): ValidationResult {
  if (typeof email !== "string" || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return { success: false, error: "invalid_email" };
  }
  return { success: true };
}

export function validateName(name: unknown): ValidationResult {
  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 80) {
    return { success: false, error: "invalid_name" };
  }
  return { success: true };
}

export function validatePassword(password: unknown): ValidationResult {
  if (typeof password !== "string" || password.length < 8 || password.length > 128) {
    return { success: false, error: "invalid_password" };
  }
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return { success: false, error: "weak_password" };
  }
  return { success: true };
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function validateProjectName(name: unknown): ValidationResult {
  if (typeof name !== "string" || name.trim().length < 1 || name.trim().length > 120) {
    return { success: false, error: "invalid_project_name" };
  }
  return { success: true };
}

export function validateTemplateId(templateId: unknown): ValidationResult {
  if (typeof templateId !== "string" || !/^[a-z0-9-]{2,80}$/.test(templateId)) {
    return { success: false, error: "invalid_template" };
  }
  return { success: true };
}

export function validateDeveloperKeyName(name: unknown): ValidationResult {
  if (typeof name !== "string" || name.trim().length < 1 || name.trim().length > 80) {
    return { success: false, error: "invalid_developer_key_name" };
  }
  return { success: true };
}

export function validateDownloadFormat(format: unknown): ValidationResult {
  if (format !== "png" && format !== "jpg") {
    return { success: false, error: "invalid_format" };
  }
  return { success: true };
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateAsset(input: unknown): ValidationResult {
  if (!isRecord(input)) return { success: false, error: "invalid_asset" };
  if (validateName(input.name).success === false) return { success: false, error: "invalid_asset_name" };
  if (typeof input.type !== "string" || !/^image\/(png|jpeg|webp)$/.test(input.type)) {
    return { success: false, error: "invalid_asset_type" };
  }
  if (typeof input.data !== "string" || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(input.data)) {
    return { success: false, error: "invalid_asset_data" };
  }
  if (input.data.length > 7_000_000) return { success: false, error: "asset_too_large" };
  return { success: true };
}
