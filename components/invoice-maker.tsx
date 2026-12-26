"use client";

import { useState, type FormEvent } from "react";
import { Poster } from "@/components/poster";
import { useLanguage } from "@/components/language-provider";
import type { PosterDesign } from "@/lib/design";
import { downloadBlob, renderPoster } from "@/lib/export-poster";
import type { MessageKey } from "@/lib/i18n/dictionaries";
import { createInvoiceDesign, DEFAULT_INVOICE_INPUT, normalizeInvoice, serializeInvoiceBackup, type InvoiceInput, type InvoiceItemInput, type InvoiceLabels } from "@/lib/invoice";

function copyInitialInput(): InvoiceInput {
  return { ...DEFAULT_INVOICE_INPUT, items: DEFAULT_INVOICE_INPUT.items.map((item) => ({ ...item })) };
}

const backupContent = {
  download: { en: "Download backup JSON", bn: "ব্যাকআপ JSON ডাউনলোড" },
  downloaded: { en: "Invoice backup JSON downloaded", bn: "ইনভয়েস ব্যাকআপ JSON ডাউনলোড হয়েছে" },
} as const;

export function InvoiceMaker() {
  const { t, language } = useLanguage();
  const labels: InvoiceLabels = {
    title: t("invoiceTitle"),
    from: t("invoiceFromHeading"),
    to: t("invoiceToHeading"),
    date: t("invoiceDateHeading"),
    description: t("invoiceDescriptionHeading"),
    quantity: t("invoiceQuantityHeading"),
    unitPrice: t("invoiceUnitPriceHeading"),
    amount: t("invoiceAmountHeading"),
    subtotal: t("invoiceSubtotalLabel"),
    total: t("invoiceTotalLabel"),
    currency: t("invoiceCurrency"),
  };
  const [input, setInput] = useState<InvoiceInput>(copyInitialInput);
  const [design, setDesign] = useState<PosterDesign>(() => createInvoiceDesign(copyInitialInput(), labels));
  const [dirty, setDirty] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function edit() {
    setDirty(true);
    setMessage("");
    setError("");
  }

  function update(patch: Partial<InvoiceInput>) {
    setInput((current) => ({ ...current, ...patch }));
    edit();
  }

  function updateItem(index: number, patch: Partial<InvoiceItemInput>) {
    setInput((current) => ({ ...current, items: current.items.map((item, itemIndex) => itemIndex === index ? { ...item, ...patch } : item) }));
    edit();
  }

  function generate(event: FormEvent) {
    event.preventDefault();
    try {
      normalizeInvoice(input);
      setDesign(createInvoiceDesign(input, labels));
      setDirty(false);
      setMessage(t("invoiceReady"));
      setError("");
    } catch (cause) {
      const code = cause instanceof Error ? cause.message : "";
      const key: MessageKey = code === "invalid_invoice_number" ? "invalidInvoiceNumber"
        : code === "invalid_invoice_date" ? "invalidInvoiceDate"
          : code === "invalid_invoice_seller" ? "invalidInvoiceSeller"
            : code === "invalid_invoice_customer" ? "invalidInvoiceCustomer" : "invalidInvoiceItems";
      setDirty(true);
      setMessage("");
      setError(t(key));
    }
  }

  function downloadBackup() {
    if (dirty || pending) return;
    try {
      const blob = new Blob([serializeInvoiceBackup(input)], { type: "application/json;charset=utf-8" });
      downloadBlob(blob, "himel-invoice-backup.json");
      setMessage(backupContent.downloaded[language]);
      setError("");
    } catch {
      setMessage("");
      setError(t("invoiceExportFailed"));
    }
  }

  async function download(format: "png" | "jpg") {
    if (dirty) return;
    setPending(true);
    setError("");
    try {
      const blob = await renderPoster(design, format);
      downloadBlob(blob, `himel-invoice.${format}`);
      setMessage(t("invoiceDownloaded"));
    } catch {
      setMessage("");
      setError(t("invoiceExportFailed"));
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="simple-page tool-page meme-page social-card-page invoice-page">
      <div className="page-heading"><div><span className="eyebrow">{t("freeTools")}</span><h1>{t("invoiceMaker")}</h1><p>{t("invoiceMakerDescription")}</p></div></div>
      <div className="meme-builder">
        <section className="tool-card meme-controls">
          <form className="meme-form" onSubmit={generate} noValidate>
            <label className="field-label" htmlFor="invoice-number-input">{t("invoiceNumberLabel")}
              <input id="invoice-number-input" maxLength={30} value={input.invoiceNumber} onChange={(event) => update({ invoiceNumber: event.target.value })} required />
            </label>
            <label className="field-label" htmlFor="invoice-date-input">{t("invoiceDateLabel")}
              <input id="invoice-date-input" type="date" value={input.invoiceDate} onChange={(event) => update({ invoiceDate: event.target.value })} required />
            </label>
            <label className="field-label" htmlFor="invoice-seller-input">{t("invoiceSellerLabel")}
              <textarea id="invoice-seller-input" rows={3} maxLength={80} value={input.seller} onChange={(event) => update({ seller: event.target.value })} required />
            </label>
            <label className="field-label" htmlFor="invoice-customer-input">{t("invoiceCustomerLabel")}
              <textarea id="invoice-customer-input" rows={3} maxLength={80} value={input.customer} onChange={(event) => update({ customer: event.target.value })} required />
            </label>
            <fieldset className="invoice-item-fields">
              <legend>{t("invoiceItemsLegend")}</legend>
              {input.items.map((item, index) => <div className="invoice-item-row" key={index}>
                <label className="field-label invoice-item-description"><span>{t("invoiceItemDescriptionLabel")} {index + 1}</span>
                  <input aria-label={`${t("invoiceItemDescriptionLabel")} ${index + 1}`} maxLength={60} value={item.description} onChange={(event) => updateItem(index, { description: event.target.value })} />
                </label>
                <label className="field-label"><span>{t("invoiceItemQuantityLabel")} {index + 1}</span>
                  <input aria-label={`${t("invoiceItemQuantityLabel")} ${index + 1}`} inputMode="numeric" maxLength={4} value={item.quantity} onChange={(event) => updateItem(index, { quantity: event.target.value })} />
                </label>
                <label className="field-label"><span>{t("invoiceItemUnitPriceLabel")} {index + 1}</span>
                  <input aria-label={`${t("invoiceItemUnitPriceLabel")} ${index + 1}`} inputMode="decimal" maxLength={10} value={item.unitPrice} onChange={(event) => updateItem(index, { unitPrice: event.target.value })} />
                </label>
              </div>)}
              <p className="stream-guide-note">{t("invoiceItemsNote")}</p>
            </fieldset>
            <button className="button button-full" type="submit" disabled={pending}>{t("createInvoice")}</button>
          </form>
          {error && <p className="form-error" role="alert">{error}</p>}
          {message && <p className="meme-message" role="status">{message}</p>}
          <p className="tool-note">{t("invoiceLocalNote")}</p>
        </section>
        <section className="tool-card meme-preview-card social-preview" aria-label={t("socialCardPreview")}>
          <h2>{t("socialCardPreview")}</h2>
          <Poster design={design} />
          {dirty && <p className="meme-dirty" role="status">{t("memeDirty")}</p>}
          <div className="meme-downloads">
            <button className="button" type="button" disabled={dirty || pending} onClick={() => download("png")}>{t("downloadPng")}</button>
            <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => download("jpg")}>{t("downloadJpg")}</button>
            <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={downloadBackup}>{backupContent.download[language]}</button>
            <button className="button button-secondary" type="button" disabled={dirty || pending} onClick={() => window.print()}>{t("printInvoice")}</button>
          </div>
        </section>
      </div>
    </main>
  );
}
