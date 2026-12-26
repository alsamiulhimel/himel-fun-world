import type { PosterDesign, PosterElement } from "@/lib/design";

export const INVOICE_WIDTH = 1240;
export const INVOICE_HEIGHT = 1754;
export const MAX_INVOICE_BACKUP_BYTES = 64 * 1024;

export type InvoiceItemInput = {
  description: string;
  quantity: string;
  unitPrice: string;
};

export type InvoiceInput = {
  invoiceNumber: string;
  invoiceDate: string;
  seller: string;
  customer: string;
  items: InvoiceItemInput[];
};

export type InvoiceBackup = {
  format: "himel-invoice-backup";
  version: 1;
  input: InvoiceInput;
};

export type NormalizedInvoiceItem = {
  description: string;
  quantity: number;
  unitPriceCents: number;
  totalCents: number;
};

export type NormalizedInvoice = {
  invoiceNumber: string;
  invoiceDate: string;
  seller: string;
  customer: string;
  items: NormalizedInvoiceItem[];
  totalCents: number;
};

export type InvoiceLabels = {
  title: string;
  from: string;
  to: string;
  date: string;
  description: string;
  quantity: string;
  unitPrice: string;
  amount: string;
  subtotal: string;
  total: string;
  currency: string;
};

export const DEFAULT_INVOICE_INPUT: InvoiceInput = {
  invoiceNumber: "INV-0001",
  invoiceDate: "2026-01-01",
  seller: "Your Business\nDhaka, Bangladesh",
  customer: "Client Name\nDhaka, Bangladesh",
  items: [
    { description: "Design service", quantity: "1", unitPrice: "5000.00" },
    { description: "", quantity: "", unitPrice: "" },
    { description: "", quantity: "", unitPrice: "" },
  ],
};

const DEFAULT_LABELS: InvoiceLabels = {
  title: "INVOICE",
  from: "Bill from",
  to: "Bill to",
  date: "Date",
  description: "Description",
  quantity: "Qty",
  unitPrice: "Unit price",
  amount: "Amount",
  subtotal: "Subtotal",
  total: "Total",
  currency: "BDT",
};

function normalizedRequiredText(value: string, maximum: number, code: string): string {
  const text = value.trim().replace(/[ \t]+/g, " ");
  if (!text || Array.from(text).length > maximum) throw new Error(code);
  return text;
}

function normalizedDate(value: string): string {
  const date = value.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("invalid_invoice_date");
  const parsed = new Date(`${date}T00:00:00.000Z`);
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) throw new Error("invalid_invoice_date");
  return date;
}

function priceInCents(value: string): number {
  const price = value.trim();
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(price)) throw new Error("invalid_invoice_items");
  const [whole, fraction = ""] = price.split(".");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

export function normalizeInvoice(input: InvoiceInput): NormalizedInvoice {
  const invoiceNumber = normalizedRequiredText(input.invoiceNumber, 30, "invalid_invoice_number");
  const invoiceDate = normalizedDate(input.invoiceDate);
  const seller = normalizedRequiredText(input.seller, 80, "invalid_invoice_seller");
  const customer = normalizedRequiredText(input.customer, 80, "invalid_invoice_customer");
  if (input.items.length > 3) throw new Error("invalid_invoice_items");
  const items = input.items.flatMap((item): NormalizedInvoiceItem[] => {
    const description = item.description.trim().replace(/[ \t]+/g, " ");
    const quantity = item.quantity.trim();
    const unitPrice = item.unitPrice.trim();
    if (!description && !quantity && !unitPrice) return [];
    if (!description || Array.from(description).length > 60 || !/^[1-9]\d{0,3}$/.test(quantity)) throw new Error("invalid_invoice_items");
    const quantityNumber = Number(quantity);
    const unitPriceCents = priceInCents(unitPrice);
    return [{ description, quantity: quantityNumber, unitPriceCents, totalCents: quantityNumber * unitPriceCents }];
  });
  if (items.length === 0) throw new Error("invalid_invoice_items");
  return { invoiceNumber, invoiceDate, seller, customer, items, totalCents: items.reduce((sum, item) => sum + item.totalCents, 0) };
}

function copyInvoiceInput(input: InvoiceInput): InvoiceInput {
  const items = input.items.map((item) => ({ ...item }));
  while (items.length < 3) items.push({ description: "", quantity: "", unitPrice: "" });
  return { ...input, items };
}

function withinRawInvoiceLimits(input: InvoiceInput): boolean {
  return Array.from(input.invoiceNumber).length <= 30 && Array.from(input.invoiceDate).length <= 10 && Array.from(input.seller).length <= 80 && Array.from(input.customer).length <= 80 && input.items.every((item) => Array.from(item.description).length <= 60 && Array.from(item.quantity).length <= 4 && Array.from(item.unitPrice).length <= 10);
}

function parseInvoiceInput(value: unknown): InvoiceInput | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const candidate = value as Record<string, unknown>;
  if (typeof candidate.invoiceNumber !== "string" || typeof candidate.invoiceDate !== "string" || typeof candidate.seller !== "string" || typeof candidate.customer !== "string" || !Array.isArray(candidate.items) || candidate.items.length > 3) return null;
  const items: InvoiceItemInput[] = [];
  for (const value of candidate.items) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
    const item = value as Record<string, unknown>;
    if (typeof item.description !== "string" || typeof item.quantity !== "string" || typeof item.unitPrice !== "string") return null;
    items.push({ description: item.description, quantity: item.quantity, unitPrice: item.unitPrice });
  }
  const input = { invoiceNumber: candidate.invoiceNumber, invoiceDate: candidate.invoiceDate, seller: candidate.seller, customer: candidate.customer, items };
  if (!withinRawInvoiceLimits(input)) return null;
  try {
    normalizeInvoice(input);
    return copyInvoiceInput(input);
  } catch {
    return null;
  }
}

export function createInvoiceBackup(input: InvoiceInput): InvoiceBackup {
  normalizeInvoice(input);
  if (!withinRawInvoiceLimits(input)) throw new Error("invalid_invoice_backup");
  return { format: "himel-invoice-backup", version: 1, input: copyInvoiceInput(input) };
}

export function serializeInvoiceBackup(input: InvoiceInput): string {
  return `${JSON.stringify(createInvoiceBackup(input), null, 2)}\n`;
}

export function readInvoiceBackup(raw: string): InvoiceBackup | null {
  try {
    const value = JSON.parse(raw) as unknown;
    if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
    const candidate = value as Record<string, unknown>;
    if (candidate.format !== "himel-invoice-backup" || candidate.version !== 1) return null;
    const input = parseInvoiceInput(candidate.input);
    return input ? { format: "himel-invoice-backup", version: 1, input } : null;
  } catch {
    return null;
  }
}

export function formatInvoiceMoney(cents: number): string {
  if (!Number.isSafeInteger(cents) || cents < 0) throw new Error("invalid_invoice_items");
  return `${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, "0")}`;
}

export function createInvoiceDesign(input: InvoiceInput, labels: Partial<InvoiceLabels> = {}): PosterDesign {
  const invoice = normalizeInvoice(input);
  const textLabels = { ...DEFAULT_LABELS, ...labels };
  const accent = "#c1121f";
  const ink = "#172033";
  const muted = "#526075";
  const fontFamily = "Arial, 'Hind Siliguri', sans-serif";
  const text = (id: string, value: string, x: number, y: number, width: number, height: number, fontSize = 28, align: "left" | "center" | "right" = "left", color = ink, fontWeight = 500): PosterElement => ({
    id,
    type: "text",
    x,
    y,
    width,
    height,
    rotation: 0,
    text: value,
    fontSize,
    fontFamily,
    fontWeight,
    color,
    align,
  });
  const left = (width: number) => 90 + width / 2;
  const right = (width: number) => 1150 - width / 2;
  const money = (cents: number) => `${textLabels.currency} ${formatInvoiceMoney(cents)}`;
  return {
    width: INVOICE_WIDTH,
    height: INVOICE_HEIGHT,
    background: { from: "#ffffff", to: "#f1f5f9", angle: 135 },
    elements: [
      { id: "invoice-accent", type: "shape", x: INVOICE_WIDTH / 2, y: 20, width: INVOICE_WIDTH, height: 40, rotation: 0, backgroundColor: accent, borderRadius: 0, opacity: 1 },
      text("invoice-title", textLabels.title, left(500), 155, 500, 100, 66, "left", accent, 900),
      text("invoice-number", invoice.invoiceNumber, right(400), 140, 400, 60, 32, "right", ink, 800),
      text("invoice-date", `${textLabels.date}: ${invoice.invoiceDate}`, right(400), 205, 400, 50, 24, "right", muted, 500),
      text("invoice-from-heading", textLabels.from, left(480), 350, 480, 50, 26, "left", accent, 800),
      text("invoice-seller", invoice.seller, left(480), 445, 480, 120, 28, "left", ink, 500),
      text("invoice-to-heading", textLabels.to, 670 + 240, 350, 480, 50, 26, "left", accent, 800),
      text("invoice-customer", invoice.customer, 670 + 240, 445, 480, 120, 28, "left", ink, 500),
      { id: "invoice-table-rule", type: "shape", x: 620, y: 585, width: 1060, height: 4, rotation: 0, backgroundColor: accent, borderRadius: 2, opacity: 0.7 },
      text("invoice-description-heading", textLabels.description, left(480), 650, 480, 50, 23, "left", accent, 800),
      text("invoice-quantity-heading", textLabels.quantity, 640, 650, 100, 50, 23, "center", accent, 800),
      text("invoice-unit-price-heading", textLabels.unitPrice, 820, 650, 220, 50, 23, "right", accent, 800),
      text("invoice-amount-heading", textLabels.amount, right(200), 650, 200, 50, 23, "right", accent, 800),
      ...invoice.items.flatMap((item, index): PosterElement[] => {
        const y = 760 + index * 130;
        return [
          text(`invoice-item-description-${index}`, item.description, left(480), y, 480, 90, 27),
          text(`invoice-item-quantity-${index}`, String(item.quantity), 640, y, 100, 60, 27, "center"),
          text(`invoice-item-price-${index}`, money(item.unitPriceCents), 710 + 110, y, 220, 60, 25, "right"),
          text(`invoice-item-total-${index}`, money(item.totalCents), right(200), y, 200, 60, 25, "right", ink, 800),
        ];
      }),
      { id: "invoice-total-rule", type: "shape", x: 870, y: 1170, width: 560, height: 3, rotation: 0, backgroundColor: "#b8c2d1", borderRadius: 2, opacity: 0.8 },
      text("invoice-subtotal-label", textLabels.subtotal, 740, 1250, 220, 60, 28, "left", muted, 600),
      text("invoice-subtotal", money(invoice.totalCents), right(300), 1250, 300, 60, 28, "right", ink, 700),
      text("invoice-total-label", textLabels.total, 740, 1350, 220, 70, 34, "left", accent, 900),
      text("invoice-total", money(invoice.totalCents), right(300), 1350, 300, 70, 34, "right", accent, 900),
    ],
  };
}
