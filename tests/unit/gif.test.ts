import { describe, expect, it } from "vitest";
import { encodeAnimatedGif, GIF_PALETTE, quantizeGifFrame, type GifFrame } from "@/lib/gif";

type ParsedFrame = { delay: number; indices: Uint8Array };

function parseGif(bytes: Uint8Array): { width: number; height: number; loop: boolean; frames: ParsedFrame[] } {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const width = view.getUint16(6, true);
  const height = view.getUint16(8, true);
  const packed = bytes[10];
  let offset = 13;
  if (packed & 0x80) offset += 3 * (2 ** ((packed & 7) + 1));
  let loop = false;
  let delay = 0;
  const frames: ParsedFrame[] = [];
  while (offset < bytes.length) {
    const marker = bytes[offset++];
    if (marker === 0x3b) break;
    if (marker === 0x21) {
      const label = bytes[offset++];
      if (label === 0xff) loop = true;
      if (label === 0xf9) delay = view.getUint16(offset + 2, true);
      while (true) {
        const size = bytes[offset++];
        if (size === 0) break;
        offset += size;
      }
      continue;
    }
    if (marker !== 0x2c) throw new Error("invalid_gif_block");
    const localPacked = bytes[offset + 8];
    offset += 9;
    if (localPacked & 0x80) offset += 3 * (2 ** ((localPacked & 7) + 1));
    expect(bytes[offset++]).toBe(8);
    const compressed: number[] = [];
    while (true) {
      const size = bytes[offset++];
      if (size === 0) break;
      for (let index = 0; index < size; index += 1) compressed.push(bytes[offset++]);
    }
    const indices: number[] = [];
    let cursor = 0;
    let bitBuffer = 0;
    let bitCount = 0;
    const readCode = () => {
      while (bitCount < 9) {
        bitBuffer |= compressed[cursor++] << bitCount;
        bitCount += 8;
      }
      const code = bitBuffer & 0x1ff;
      bitBuffer >>>= 9;
      bitCount -= 9;
      return code;
    };
    while (true) {
      const code = readCode();
      if (code === 256) continue;
      if (code === 257) break;
      if (code > 255) throw new Error("unexpected_dictionary_code");
      indices.push(code);
    }
    frames.push({ delay, indices: Uint8Array.from(indices) });
    delay = 0;
  }
  return { width, height, loop, frames };
}

describe("animated GIF encoding", () => {
  it("quantizes opaque colors and reserves transparent pixels", () => {
    const pixels = new Uint8ClampedArray([
      0, 0, 0, 0,
      255, 255, 255, 127,
      255, 255, 255, 128,
      0, 0, 0, 255,
      255, 0, 0, 255,
    ]);
    expect(Array.from(quantizeGifFrame(pixels))).toEqual([0, 0, 255, 1, 224]);
    expect(Array.from(GIF_PALETTE.slice(255 * 3, 256 * 3))).toEqual([255, 255, 255]);
    expect(Array.from(GIF_PALETTE.slice(224 * 3, 225 * 3))).toEqual([255, 0, 0]);
    expect(() => quantizeGifFrame(new Uint8ClampedArray(3))).toThrow("invalid_gif_frame");
  });

  it("writes a looping GIF and round-trips every frame", async () => {
    const source: GifFrame[] = [
      { indices: Uint8Array.from([0, 1]), delayHundredths: 40 },
      { indices: Uint8Array.from([0, 224]), delayHundredths: 40 },
      { indices: Uint8Array.from([0, 255]), delayHundredths: 40 },
      { indices: Uint8Array.from([0, 1]), delayHundredths: 40 },
    ];
    const blob = encodeAnimatedGif(2, 1, source);
    expect(blob.type).toBe("image/gif");
    const bytes = new Uint8Array(await blob.arrayBuffer());
    expect(String.fromCharCode(...bytes.slice(0, 6))).toBe("GIF89a");
    expect(bytes[bytes.length - 1]).toBe(0x3b);
    const parsed = parseGif(bytes);
    expect(parsed.width).toBe(2);
    expect(parsed.height).toBe(1);
    expect(parsed.loop).toBe(true);
    expect(parsed.frames).toHaveLength(4);
    expect(parsed.frames.map((frame) => frame.delay)).toEqual([40, 40, 40, 40]);
    parsed.frames.forEach((frame, index) => expect(Array.from(frame.indices)).toEqual(Array.from(source[index].indices)));
  });

  it("validates dimensions, frames and delays", () => {
    expect(() => encodeAnimatedGif(0, 1, [])).toThrow("invalid_gif_dimensions");
    expect(() => encodeAnimatedGif(1, 1, [])).toThrow("invalid_gif_frames");
    expect(() => encodeAnimatedGif(2, 1, [{ indices: new Uint8Array(1), delayHundredths: 40 }])).toThrow("invalid_gif_frame");
    expect(() => encodeAnimatedGif(1, 1, [{ indices: new Uint8Array(1), delayHundredths: -1 }])).toThrow("invalid_gif_delay");
  });
});
