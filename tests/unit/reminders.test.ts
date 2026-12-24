import { describe, expect, it } from "vitest";
import { addReminder, createReminder, isReminderDue, MAX_REMINDERS, parseReminders, readReminders, reminderTimestamp, sortReminders, validateReminderTitle, type Reminder } from "@/lib/reminders";

const now = new Date(2026, 0, 1, 0, 0).getTime();
const input = { title: "  ঈদ পরিকল্পনা  ", date: "2026-01-02", time: "09:30" };

function reminder(patch: Partial<Reminder> = {}): Reminder {
  return { id: "one", title: "Event", date: "2026-01-02", time: "09:30", createdAt: new Date(now).toISOString(), ...patch };
}

describe("reminder validation", () => {
  it("trims bilingual titles and creates a future reminder", () => {
    expect(createReminder(input, "id-1", now)).toEqual({ id: "id-1", title: "ঈদ পরিকল্পনা", date: input.date, time: input.time, createdAt: new Date(now).toISOString() });
  });

  it.each(["", "   ", "!!!", "x".repeat(81)])("rejects invalid title %j", (title) => {
    expect(() => validateReminderTitle(title)).toThrow("invalid_reminder_title");
  });

  it.each([
    { date: "2026-02-30", time: "10:00" },
    { date: "2026-01-01", time: "24:00" },
    { date: "2026-01-01", time: "10:60" },
    { date: "1999-12-31", time: "10:00" },
    { date: "01-01-2026", time: "10:00" },
  ])("rejects impossible date/time %j", (value) => {
    expect(() => reminderTimestamp(value)).toThrow("invalid_reminder_datetime");
  });

  it("rejects past events and invalid IDs", () => {
    expect(() => createReminder({ ...input, date: "2026-01-01", time: "00:00" }, "id-1", now)).toThrow("reminder_in_past");
    expect(() => createReminder(input, "", now)).toThrow("invalid_reminder");
  });

  it("computes local timestamps and due status", () => {
    const item = reminder();
    expect(reminderTimestamp(item)).toBe(new Date(2026, 0, 2, 9, 30).getTime());
    expect(isReminderDue(item, now)).toBe(false);
    expect(isReminderDue(item, reminderTimestamp(item))).toBe(true);
  });
});

describe("reminder collection and storage", () => {
  it("adds without mutating, rejects duplicates and enforces the limit", () => {
    const initial = [reminder()];
    const next = addReminder(initial, reminder({ id: "two" }));
    expect(next).toHaveLength(2);
    expect(initial).toHaveLength(1);
    expect(() => addReminder(next, reminder({ id: "two" }))).toThrow("duplicate_reminder");
    expect(() => addReminder(Array.from({ length: MAX_REMINDERS }, (_, index) => reminder({ id: String(index) })), reminder({ id: "new" }))).toThrow("reminder_limit");
  });

  it("sorts by event time then creation time", () => {
    const later = reminder({ id: "later", date: "2026-01-03" });
    const earlier = reminder({ id: "earlier", date: "2026-01-01", time: "23:00" });
    expect(sortReminders([later, earlier]).map((item) => item.id)).toEqual(["earlier", "later"]);
  });

  it("restores valid entries, sorts them and skips malformed or duplicate records", () => {
    const valid = reminder();
    const parsed = parseReminders([reminder({ id: "later", date: "2026-01-03" }), null, { ...valid, title: "" }, valid, valid, reminder({ id: "bad-date", date: "2026-02-30" })]);
    expect(parsed.map((item) => item.id)).toEqual(["one", "later"]);
  });

  it.each([null, {}, "bad", Array.from({ length: MAX_REMINDERS + 1 })])("returns an empty list for malformed storage %j", (value) => {
    expect(parseReminders(value)).toEqual([]);
  });

  it("handles malformed JSON", () => {
    expect(readReminders("{bad")).toEqual([]);
    expect(readReminders(null)).toEqual([]);
    expect(readReminders(JSON.stringify([reminder()]))).toHaveLength(1);
  });
});
