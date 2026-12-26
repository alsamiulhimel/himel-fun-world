import { describe, expect, it } from "vitest";
import { createInvoiceBackup, createInvoiceDesign, DEFAULT_INVOICE_INPUT, formatInvoiceMoney, INVOICE_HEIGHT, INVOICE_WIDTH, normalizeInvoice, readInvoiceBackup, serializeInvoiceBackup, type InvoiceInput, type InvoiceItemInput } from "@/lib/invoice";

function validInput(): InvoiceInput {
  return { ...DEFAULT_INVOICE_INPUT, items: DEFAULT_INVOICE_INPUT.items.map((item) => ({ ...item })) };
}

function item(description: string, quantity: string, unitPrice: string): InvoiceItemInput {
  return { description, quantity, unitPrice };
}

describe("invoice normalization", () => {
  it("calculates the default total in integer cents and ignores blank rows", () => {
    const invoice = normalizeInvoice(validInput());
    expect(invoice.items).toHaveLength(1);
    expect(invoice.items[0]).toEqual({ description: "Design service", quantity: 1, unitPriceCents: 500000, totalCents: 500000 });
    expect(invoice.totalCents).toBe(500000);
  });

  it("calculates multiple quantities and decimal prices without floating-point artifacts", () => {
    const input = validInput();
    input.items = [item("Logo", "2", "1500.50"), item("Banner", "1", "499.50"), item("", "", "")];
    const invoice = normalizeInvoice(input);
    expect(invoice.items.map((entry) => entry.totalCents)).toEqual([300100, 49950]);
    expect(invoice.totalCents).toBe(350050);
    expect(formatInvoiceMoney(invoice.totalCents)).toBe("3500.50");
  });

  it("trims and normalizes editable text", () => {
    const input = validInput();
    input.invoiceNumber = "  INV-42  ";
    input.seller = "  My   Business\nDhaka  ";
    input.customer = "  Client   Name  ";
    input.items[0].description = "  Brand   design  ";
    const invoice = normalizeInvoice(input);
    expect(invoice.invoiceNumber).toBe("INV-42");
    expect(invoice.seller).toBe("My Business\nDhaka");
    expect(invoice.customer).toBe("Client Name");
    expect(invoice.items[0].description).toBe("Brand design");
  });

  it.each(["2024-02-29", "2026-01-01"])("accepts a real ISO date %s", (invoiceDate) => {
    const input = validInput();
    input.invoiceDate = invoiceDate;
    expect(normalizeInvoice(input).invoiceDate).toBe(invoiceDate);
  });

  it.each(["2023-02-29", "2024-02-30", "01-01-2026", "", "2026-1-01"])("rejects an invalid ISO date %s", (invoiceDate) => {
    const input = validInput();
    input.invoiceDate = invoiceDate;
    expect(() => normalizeInvoice(input)).toThrow("invalid_invoice_date");
  });

  it.each([
    ["invoiceNumber", "", "invalid_invoice_number"],
    ["invoiceNumber", "x".repeat(31), "invalid_invoice_number"],
    ["seller", "", "invalid_invoice_seller"],
    ["seller", "x".repeat(81), "invalid_invoice_seller"],
    ["customer", "", "invalid_invoice_customer"],
    ["customer", "x".repeat(81), "invalid_invoice_customer"],
  ] as const)("validates %s", (field, value, code) => {
    const input = validInput();
    input[field] = value;
    expect(() => normalizeInvoice(input)).toThrow(code);
  });

  it.each([
    [],
    [item("", "", "")],
    [item("Logo", "", "100")],
    [item("Logo", "1", "")],
    [item("", "1", "100")],
    [item("Logo", "0", "100")],
    [item("Logo", "1.5", "100")],
    [item("Logo", "10000", "100")],
    [item("Logo", "1", "-1")],
    [item("Logo", "1", "1.234")],
    [item("Logo", "1", "12345678")],
    [item("x".repeat(61), "1", "100")],
    [item("One", "1", "1"), item("Two", "1", "1"), item("Three", "1", "1"), item("Four", "1", "1")],
  ].map((items) => ({ items })))("rejects invalid line items %#", ({ items }) => {
    const input = validInput();
    input.items = items;
    expect(() => normalizeInvoice(input)).toThrow("invalid_invoice_items");
  });
});

describe("invoice backup", () => {
  it("serializes validated independent editable input with three item rows", () => {
    const input = validInput();
    input.invoiceNumber = "  INV-42  ";
    input.items = [item("Logo", "2", "1500.50"), item("", "", "")];
    const backup = createInvoiceBackup(input);
    expect(backup.format).toBe("himel-invoice-backup");
    expect(backup.version).toBe(1);
    expect(backup.input).toEqual({ ...input, items: [input.items[0], input.items[1], item("", "", "")] });
    expect(backup.input.invoiceNumber).toBe("  INV-42  ");
    expect(backup.input).not.toBe(input);
    expect(backup.input.items).not.toBe(input.items);
    expect(backup.input.items[0]).not.toBe(input.items[0]);
    const serialized = serializeInvoiceBackup(input);
    expect(serialized.endsWith("\n")).toBe(true);
    expect(JSON.parse(serialized)).toEqual(backup);
    backup.input.items[0].description = "Changed";
    expect(input.items[0].description).toBe("Logo");
    const invalid = validInput();
    invalid.items[0].quantity = "0";
    expect(() => serializeInvoiceBackup(invalid)).toThrow("invalid_invoice_items");
    const excessiveWhitespace = validInput();
    excessiveWhitespace.invoiceNumber = `${" ".repeat(31)}INV`;
    expect(() => serializeInvoiceBackup(excessiveWhitespace)).toThrow("invalid_invoice_backup");
  });

  it("round-trips valid JSON and rejects malformed schemas or invoice data", () => {
    const input = validInput();
    const backup = createInvoiceBackup(input);
    expect(readInvoiceBackup(serializeInvoiceBackup(input))).toEqual(backup);
    const raw = JSON.stringify({ format: "himel-invoice-backup", version: 1, input: { ...input, invoiceNumber: "  INV-42  ", items: [item("Logo", "2", "1500.50")] } });
    const restored = readInvoiceBackup(raw);
    expect(restored?.input.invoiceNumber).toBe("  INV-42  ");
    expect(restored?.input.items).toHaveLength(3);
    expect(restored?.input.items[1]).toEqual(item("", "", ""));
    expect(restored?.input.items[2]).toEqual(item("", "", ""));
    const invalid = [
      "not-json",
      "null",
      "[]",
      JSON.stringify({ ...backup, format: "himel-invoice" }),
      JSON.stringify({ ...backup, version: 2 }),
      JSON.stringify({ ...backup, input: { ...backup.input, seller: "" } }),
      JSON.stringify({ ...backup, input: { ...backup.input, invoiceDate: "2026-02-30" } }),
      JSON.stringify({ ...backup, input: { ...backup.input, items: "invalid" } }),
      JSON.stringify({ ...backup, input: { ...backup.input, items: [{ description: "Logo" }] } }),
      JSON.stringify({ ...backup, input: { ...backup.input, items: [item("Logo", "0", "100")] } }),
      JSON.stringify({ ...backup, input: { ...backup.input, items: [item("One", "1", "1"), item("Two", "1", "1"), item("Three", "1", "1"), item("Four", "1", "1")] } }),
      JSON.stringify({ ...backup, input: { ...backup.input, invoiceNumber: `${" ".repeat(31)}INV` } }),
      JSON.stringify({ ...backup, input: { ...backup.input, items: [item(`${" ".repeat(61)}Logo`, "1", "100")] } }),
    ];
    for (const value of invalid) expect(readInvoiceBackup(value)).toBeNull();
  });
});

describe("invoice design", () => {
  it("creates an exact A4-portrait design with localized labels and calculated totals", () => {
    const input = validInput();
    input.items = [item("Logo", "2", "1500.50"), item("Banner", "1", "499.50"), item("", "", "")];
    const design = createInvoiceDesign(input, { title: "INVOICE", total: "Total", currency: "BDT" });
    expect(design.width).toBe(INVOICE_WIDTH);
    expect(design.height).toBe(INVOICE_HEIGHT);
    expect(design.width).toBe(1240);
    expect(design.height).toBe(1754);
    expect(design.elements.find((element) => element.id === "invoice-item-total-0")?.text).toBe("BDT 3001.00");
    expect(design.elements.find((element) => element.id === "invoice-item-total-1")?.text).toBe("BDT 499.50");
    expect(design.elements.find((element) => element.id === "invoice-total")?.text).toBe("BDT 3500.50");
    expect(design.elements.some((element) => element.id === "invoice-item-description-2")).toBe(false);
    for (const element of design.elements) {
      expect(element.x - element.width / 2).toBeGreaterThanOrEqual(0);
      expect(element.x + element.width / 2).toBeLessThanOrEqual(design.width);
      expect(element.y - element.height / 2).toBeGreaterThanOrEqual(0);
      expect(element.y + element.height / 2).toBeLessThanOrEqual(design.height);
    }
  });

  it("formats only non-negative safe integer cents", () => {
    expect(formatInvoiceMoney(0)).toBe("0.00");
    expect(formatInvoiceMoney(5)).toBe("0.05");
    expect(formatInvoiceMoney(50)).toBe("0.50");
    expect(formatInvoiceMoney(500000)).toBe("5000.00");
    expect(() => formatInvoiceMoney(-1)).toThrow("invalid_invoice_items");
    expect(() => formatInvoiceMoney(1.5)).toThrow("invalid_invoice_items");
    expect(() => formatInvoiceMoney(Number.MAX_SAFE_INTEGER + 1)).toThrow("invalid_invoice_items");
  });
});
