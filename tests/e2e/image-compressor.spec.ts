import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.fulfill({ contentType: "application/json", body: JSON.stringify({ user: null }) }));
});

async function pngBuffer(page: import("@playwright/test").Page): Promise<Buffer> {
  const bytes = await page.evaluate(async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 480;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("canvas_unavailable");
    const gradient = context.createLinearGradient(0, 0, 640, 480);
    gradient.addColorStop(0, "#ef233c");
    gradient.addColorStop(1, "#ffd60a");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 640, 480);
    const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((value) => value ? resolve(value) : reject(new Error("empty")), "image/png"));
    return Array.from(new Uint8Array(await blob.arrayBuffer()));
  });
  return Buffer.from(bytes);
}

test("converts and downloads a resized WebP image", async ({ page }) => {
  await page.goto("/tools/image-compressor");
  const buffer = await pngBuffer(page);
  await page.getByTestId("image-input").setInputFiles({ name: "sample.png", mimeType: "image/png", buffer });
  await page.getByLabel("সর্বোচ্চ ডাইমেনশন", { exact: true }).fill("320");
  await page.getByRole("button", { name: "ছবি রূপান্তর করুন", exact: true }).click();
  await expect(page.getByTestId("image-result")).toContainText("320 × 240");
  await expect(page.getByTestId("image-result")).toContainText("image/webp");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: /ছবি ডাউনলোড/ }).click();
  expect((await downloadPromise).suggestedFilename()).toBe("himel-image.webp");
});

test("rejects an unsupported file", async ({ page }) => {
  await page.goto("/tools/image-compressor");
  await page.getByTestId("image-input").setInputFiles({ name: "note.txt", mimeType: "text/plain", buffer: Buffer.from("hello") });
  await expect(page.locator(".form-error[role='alert']")).toHaveText("শুধু PNG, JPEG বা WebP ছবি বাছুন");
});

test("requires an image before conversion", async ({ page }) => {
  await page.goto("/tools/image-compressor");
  await expect(page.getByRole("button", { name: "ছবি রূপান্তর করুন", exact: true })).toBeDisabled();
});
