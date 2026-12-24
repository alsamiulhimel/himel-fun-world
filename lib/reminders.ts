export const REMINDER_STORAGE_KEY = "hfw-event-reminders-v1";
export const MAX_REMINDERS = 50;

export type Reminder = {
  id: string;
  title: string;
  date: string;
  time: string;
  createdAt: string;
};

export type ReminderDateTime = Pick<Reminder, "date" | "time">;
export type ReminderInput = ReminderDateTime & Pick<Reminder, "title">;

export function reminderTimestamp(reminder: ReminderDateTime): number {
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(reminder.date);
  const timeMatch = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(reminder.time);
  if (!dateMatch || !timeMatch) throw new Error("invalid_reminder_datetime");
  const year = Number(dateMatch[1]);
  const month = Number(dateMatch[2]);
  const day = Number(dateMatch[3]);
  const hour = Number(timeMatch[1]);
  const minute = Number(timeMatch[2]);
  if (year < 2000 || year > 2999) throw new Error("invalid_reminder_datetime");
  const value = new Date(year, month - 1, day, hour, minute, 0, 0);
  if (value.getFullYear() !== year || value.getMonth() !== month - 1 || value.getDate() !== day || value.getHours() !== hour || value.getMinutes() !== minute) {
    throw new Error("invalid_reminder_datetime");
  }
  return value.getTime();
}

export function validateReminderTitle(value: string): string {
  const title = value.trim();
  if (title.length < 1 || title.length > 80 || !/[\p{L}\p{N}]/u.test(title)) throw new Error("invalid_reminder_title");
  return title;
}

export function createReminder(input: ReminderInput, id: string, now: number): Reminder {
  if (!id || id.length > 100 || !Number.isFinite(now)) throw new Error("invalid_reminder");
  const reminder = { id, title: validateReminderTitle(input.title), date: input.date, time: input.time, createdAt: new Date(now).toISOString() };
  if (reminderTimestamp(reminder) <= now) throw new Error("reminder_in_past");
  return reminder;
}

export function addReminder(reminders: Reminder[], reminder: Reminder): Reminder[] {
  if (reminders.length >= MAX_REMINDERS) throw new Error("reminder_limit");
  if (reminders.some((item) => item.id === reminder.id)) throw new Error("duplicate_reminder");
  return [...reminders, reminder];
}

export function sortReminders(reminders: Reminder[]): Reminder[] {
  return [...reminders].sort((a, b) => reminderTimestamp(a) - reminderTimestamp(b) || a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id));
}

export function isReminderDue(reminder: Reminder, now: number): boolean {
  return reminderTimestamp(reminder) <= now;
}

export function parseReminders(value: unknown): Reminder[] {
  if (!Array.isArray(value) || value.length > MAX_REMINDERS) return [];
  const ids = new Set<string>();
  const reminders: Reminder[] = [];
  for (const candidate of value) {
    if (typeof candidate !== "object" || candidate === null) continue;
    const item = candidate as Record<string, unknown>;
    if (typeof item.id !== "string" || !item.id || item.id.length > 100 || ids.has(item.id)) continue;
    if (typeof item.title !== "string" || typeof item.date !== "string" || typeof item.time !== "string" || typeof item.createdAt !== "string" || !Number.isFinite(Date.parse(item.createdAt))) continue;
    try {
      const reminder = { id: item.id, title: validateReminderTitle(item.title), date: item.date, time: item.time, createdAt: item.createdAt };
      reminderTimestamp(reminder);
      reminders.push(reminder);
      ids.add(item.id);
    } catch {
      continue;
    }
  }
  return sortReminders(reminders);
}

export function readReminders(raw: string | null): Reminder[] {
  if (!raw) return [];
  try {
    return parseReminders(JSON.parse(raw));
  } catch {
    return [];
  }
}
