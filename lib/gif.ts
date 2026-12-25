export type GifFrame = {
  indices: Uint8Array;
  delayHundredths: number;
};

function createPalette(): Uint8Array {
  const palette = new Uint8Array(256 * 3);
  for (let index = 0; index < 256; index += 1) {
    const color = index <= 1 ? 0 : index;
    const red = (color >> 5) & 7;
    const green = (color >> 2) & 7;
    const blue = color & 3;
    palette[index * 3] = Math.round(red * 255 / 7);
    palette[index * 3 + 1] = Math.round(green * 255 / 7);
    palette[index * 3 + 2] = Math.round(blue * 255 / 3);
  }
  return palette;
}

export const GIF_PALETTE = createPalette();

export function quantizeGifFrame(pixels: Uint8ClampedArray): Uint8Array {
  if (pixels.length % 4 !== 0) throw new Error("invalid_gif_frame");
  const indices = new Uint8Array(pixels.length / 4);
  for (let index = 0; index < indices.length; index += 1) {
    const offset = index * 4;
    if (pixels[offset + 3] < 128) continue;
    const red = Math.round(pixels[offset] / 255 * 7);
    const green = Math.round(pixels[offset + 1] / 255 * 7);
    const blue = Math.round(pixels[offset + 2] / 255 * 3);
    const color = (red << 5) | (green << 2) | blue;
    indices[index] = color <= 1 ? 1 : color;
  }
  return indices;
}

class ByteWriter {
  private readonly bytes: number[] = [];

  writeByte(value: number): void {
    this.bytes.push(value & 255);
  }

  writeBytes(values: ArrayLike<number>): void {
    for (let index = 0; index < values.length; index += 1) this.writeByte(values[index]);
  }

  writeAscii(value: string): void {
    for (let index = 0; index < value.length; index += 1) this.writeByte(value.charCodeAt(index));
  }

  writeUInt16(value: number): void {
    this.writeByte(value);
    this.writeByte(value >> 8);
  }

  toUint8Array(): Uint8Array {
    return Uint8Array.from(this.bytes);
  }
}

function compressIndices(indices: Uint8Array): number[] {
  const output: number[] = [];
  let bitBuffer = 0;
  let bitCount = 0;
  const writeCode = (code: number) => {
    bitBuffer |= code << bitCount;
    bitCount += 9;
    while (bitCount >= 8) {
      output.push(bitBuffer & 255);
      bitBuffer >>>= 8;
      bitCount -= 8;
    }
  };
  for (let offset = 0; offset < indices.length; offset += 200) {
    writeCode(256);
    const end = Math.min(offset + 200, indices.length);
    for (let index = offset; index < end; index += 1) writeCode(indices[index]);
  }
  writeCode(257);
  if (bitCount > 0) output.push(bitBuffer & 255);
  return output;
}

function writeSubblocks(writer: ByteWriter, bytes: number[]): void {
  for (let offset = 0; offset < bytes.length; offset += 255) {
    const block = bytes.slice(offset, offset + 255);
    writer.writeByte(block.length);
    writer.writeBytes(block);
  }
  writer.writeByte(0);
}

export function encodeAnimatedGif(width: number, height: number, frames: readonly GifFrame[]): Blob {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0 || width > 65535 || height > 65535) throw new Error("invalid_gif_dimensions");
  if (frames.length === 0) throw new Error("invalid_gif_frames");
  const frameLength = width * height;
  for (const frame of frames) {
    if (frame.indices.length !== frameLength) throw new Error("invalid_gif_frame");
    if (!Number.isInteger(frame.delayHundredths) || frame.delayHundredths < 0 || frame.delayHundredths > 65535) throw new Error("invalid_gif_delay");
  }
  const writer = new ByteWriter();
  writer.writeAscii("GIF89a");
  writer.writeUInt16(width);
  writer.writeUInt16(height);
  writer.writeBytes([0xf7, 0, 0]);
  writer.writeBytes(GIF_PALETTE);
  writer.writeBytes([0x21, 0xff, 0x0b]);
  writer.writeAscii("NETSCAPE2.0");
  writer.writeBytes([0x03, 0x01, 0x00, 0x00, 0x00]);
  for (const frame of frames) {
    writer.writeBytes([0x21, 0xf9, 0x04, 0x09]);
    writer.writeUInt16(frame.delayHundredths);
    writer.writeBytes([0x00, 0x00]);
    writer.writeByte(0x2c);
    writer.writeUInt16(0);
    writer.writeUInt16(0);
    writer.writeUInt16(width);
    writer.writeUInt16(height);
    writer.writeBytes([0x00, 0x08]);
    writeSubblocks(writer, compressIndices(frame.indices));
  }
  writer.writeByte(0x3b);
  const bytes = writer.toUint8Array();
  return new Blob([bytes.buffer as ArrayBuffer], { type: "image/gif" });
}
