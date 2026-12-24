import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const checklist = readFileSync(path.join(process.cwd(), "docs/FEATURE_CHECKLIST.md"), "utf8");
const rows = checklist.split("\n").filter((line) => /^\| \d+ \|/.test(line));

describe("101-point feature checklist", () => {
  it("contains exactly 101 feature rows", () => expect(rows).toHaveLength(101));

  it("contains every point in sequence without omissions", () => {
    const numbers = rows.map((row) => Number(row.match(/^\| (\d+)/)?.[1]));
    expect(numbers).toEqual(Array.from({ length: 101 }, (_, index) => index + 1));
  });

  it("assigns a valid status to every point", () => {
    const statuses = rows.map((row) => row.split("|")[3].trim());
    expect(statuses.every((status) => ["Done", "Partial", "Pending"].includes(status))).toBe(true);
  });
});
