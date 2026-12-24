import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "@/lib/server/password";

describe("password hashing", () => {
  it("stores salt and key in the expected format", async () => {
    const hash = await hashPassword("funworld1");
    expect(hash.split(":")).toHaveLength(2);
    expect(hash.split(":")[0]).toHaveLength(32);
    expect(hash.split(":")[1]).toHaveLength(128);
  });
  it("verifies the correct password", async () => expect(await verifyPassword("funworld1", await hashPassword("funworld1"))).toBe(true));
  it("rejects an incorrect password", async () => expect(await verifyPassword("wrongpass1", await hashPassword("funworld1"))).toBe(false));
  it("uses a unique salt for each hash", async () => expect(await hashPassword("funworld1")).not.toBe(await hashPassword("funworld1")));
  it("rejects malformed stored hashes", async () => expect(await verifyPassword("funworld1", "malformed")).toBe(false));
  it("rejects malformed hexadecimal hashes without throwing", async () => expect(await verifyPassword("funworld1", "abc:xyz")).toBe(false));
  it("does not store the plaintext password", async () => expect(await hashPassword("funworld1")).not.toContain("funworld1"));
});
