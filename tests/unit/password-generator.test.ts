import { afterEach, describe, expect, it, vi } from "vitest";
import {
  defaultPasswordOptions,
  generatePassword,
  secureRandomInt,
  validatePasswordOptions,
  type PasswordOptions,
} from "@/lib/password-generator";

const allOptions: PasswordOptions = { ...defaultPasswordOptions };

afterEach(() => vi.unstubAllGlobals());

describe("password generator", () => {
  it("generates the default 16-character password with every selected category", () => {
    const password = generatePassword(allOptions);
    expect(password).toHaveLength(16);
    expect(password).toMatch(/[A-Z]/);
    expect(password).toMatch(/[a-z]/);
    expect(password).toMatch(/[0-9]/);
    expect(password).toMatch(/[!@#$%^&*()\-_=+\[\]{}?]/);
  });

  it.each([8, 24, 64])("respects a requested length of %i", (length) => {
    expect(generatePassword({ ...allOptions, length })).toHaveLength(length);
  });

  it("can generate numbers only", () => {
    const password = generatePassword({ length: 32, uppercase: false, lowercase: false, numbers: true, symbols: false });
    expect(password).toMatch(/^[0-9]{32}$/);
  });

  it("uses only selected character sets", () => {
    const password = generatePassword({ length: 40, uppercase: false, lowercase: true, numbers: false, symbols: false });
    expect(password).toMatch(/^[a-z]{40}$/);
  });

  it("guarantees every selected category with a deterministic random source", () => {
    const password = generatePassword(allOptions, () => 0);
    expect(password).toMatch(/[A-Z]/);
    expect(password).toMatch(/[a-z]/);
    expect(password).toMatch(/[0-9]/);
    expect(password).toMatch(/[!@#$%^&*()\-_=+\[\]{}?]/);
  });

  it.each([7, 65, 8.5])("rejects invalid length %s", (length) => {
    expect(validatePasswordOptions({ ...allOptions, length })).toBe("invalid_length");
    expect(() => generatePassword({ ...allOptions, length })).toThrow("invalid_length");
  });

  it("rejects an empty character selection", () => {
    const options = { length: 16, uppercase: false, lowercase: false, numbers: false, symbols: false };
    expect(validatePasswordOptions(options)).toBe("no_character_set");
    expect(() => generatePassword(options)).toThrow("no_character_set");
  });

  it("uses rejection sampling to avoid modulo bias", () => {
    const values = [4_294_967_295, 25];
    const getRandomValues = vi.fn((buffer: Uint32Array) => {
      buffer[0] = values.shift() ?? 0;
      return buffer;
    });
    vi.stubGlobal("crypto", { getRandomValues });
    expect(secureRandomInt(10)).toBe(5);
    expect(getRandomValues).toHaveBeenCalledTimes(2);
  });

  it("rejects an invalid random range", () => {
    expect(() => secureRandomInt(0)).toThrow("invalid_random_range");
  });
});
