"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLanguage } from "@/components/language-provider";
import { addReminder, createReminder, isReminderDue, readReminders, REMINDER_STORAGE_KEY, reminderTimestamp, sortReminders, type Reminder } from "@/lib/reminders";

type PermissionState = NotificationPermission | "unsupported";

export function EventReminders() {
  const { t, language } = useLanguage();
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [now, setNow] = useState(0);
  const [error, setError] = useState("");
  const [permission, setPermission] = useState<PermissionState>("default");
  const [notificationError, setNotificationError] = useState("");

  useEffect(() => {
    setReminders(readReminders(window.localStorage.getItem(REMINDER_STORAGE_KEY)));
    setNow(Date.now());
    setPermission("Notification" in window ? Notification.permission : "unsupported");
    setLoaded(true);
    const interval = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(REMINDER_STORAGE_KEY, JSON.stringify(reminders));
    } catch {
      setError(t("reminderStorageFailed"));
    }
  }, [loaded, reminders, t]);

  useEffect(() => {
    if (!loaded || permission !== "granted") return;
    let cancelled = false;
    const timers = new Set<number>();
    const schedule = (reminder: Reminder) => {
      const delay = reminderTimestamp(reminder) - Date.now();
      if (delay <= 0 || cancelled) return;
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        if (cancelled) return;
        if (delay > 2_147_000_000) {
          schedule(reminder);
          return;
        }
        try {
          new Notification(reminder.title, { body: formatDate(reminder), tag: `hfw-reminder-${reminder.id}` });
          setNow(Date.now());
        } catch {
          setNotificationError(t("notificationFailed"));
        }
      }, Math.min(delay, 2_147_000_000));
      timers.add(timer);
    };
    reminders.forEach(schedule);
    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, [loaded, permission, reminders, language, t]);

  function formatDate(reminder: Reminder): string {
    return new Date(reminderTimestamp(reminder)).toLocaleString(language === "bn" ? "bn-BD" : "en-GB", { dateStyle: "medium", timeStyle: "short" });
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    try {
      const reminder = createReminder({ title, date, time }, crypto.randomUUID(), Date.now());
      setReminders(sortReminders(addReminder(reminders, reminder)));
      setTitle("");
      setNow(Date.now());
      setError("");
    } catch (cause) {
      const code = cause instanceof Error ? cause.message : "";
      setError(t(code === "invalid_reminder_title" ? "invalidReminderTitle" : code === "reminder_in_past" ? "reminderInPast" : code === "reminder_limit" ? "reminderLimit" : "invalidReminderDateTime"));
    }
  }

  async function requestNotifications() {
    if (!("Notification" in window)) {
      setPermission("unsupported");
      return;
    }
    try {
      setPermission(await Notification.requestPermission());
      setNotificationError("");
    } catch {
      setNotificationError(t("notificationFailed"));
    }
  }

  const permissionText = permission === "granted" ? t("notificationGranted") : permission === "denied" ? t("notificationDenied") : permission === "unsupported" ? t("notificationUnsupported") : t("notificationDefault");
  const dueCount = reminders.filter((reminder) => isReminderDue(reminder, now)).length;
  const upcomingCount = reminders.length - dueCount;

  return (
    <main className="simple-page tool-page reminders-page">
      <section className="tool-card reminders-card">
        <div className="tool-icon" aria-hidden="true">⏰</div>
        <span className="eyebrow">{t("freeTools")}</span>
        <h1>{t("eventReminders")}</h1>
        <p className="tool-description">{t("eventRemindersDescription")}</p>
        <form className="reminder-form" onSubmit={submit} noValidate>
          <label className="field-label" htmlFor="reminder-title">{t("reminderTitle")}
            <input id="reminder-title" value={title} maxLength={80} placeholder={t("reminderTitlePlaceholder")} onChange={(event) => setTitle(event.target.value)} required />
          </label>
          <div className="reminder-date-row">
            <label className="field-label" htmlFor="reminder-date">{t("reminderDate")}
              <input id="reminder-date" type="date" min="2000-01-01" max="2999-12-31" value={date} onChange={(event) => setDate(event.target.value)} required />
            </label>
            <label className="field-label" htmlFor="reminder-time">{t("reminderTime")}
              <input id="reminder-time" type="time" value={time} onChange={(event) => setTime(event.target.value)} required />
            </label>
          </div>
          <button className="button button-full" type="submit">{t("addReminder")}</button>
        </form>
        {error && <p className="form-error" role="alert">{error}</p>}
        <section className="notification-panel" aria-label={t("notificationStatus")}>
          <div><strong>{t("notificationStatus")}</strong><span data-testid="notification-permission">{permissionText}</span></div>
          <button className="button button-secondary" type="button" disabled={permission !== "default"} onClick={requestNotifications}>{t("enableNotifications")}</button>
        </section>
        {notificationError && <p className="form-error" role="alert">{notificationError}</p>}
        <div className="reminder-summary">
          <span>{t("upcomingReminders")}: <strong data-testid="upcoming-count">{upcomingCount}</strong></span>
          <span>{t("dueReminders")}: <strong data-testid="due-count">{dueCount}</strong></span>
        </div>
        <section className="reminder-list-section" aria-label={t("reminderList")}>
          <h2>{t("reminderList")}</h2>
          {!loaded ? <p className="empty-state">{t("loading")}</p> : reminders.length === 0 ? <p className="empty-state" data-testid="reminder-empty">{t("noReminders")}</p> : <div className="reminder-list">
            {reminders.map((reminder) => {
              const due = isReminderDue(reminder, now);
              return <article className={`reminder-item${due ? " is-due" : ""}`} data-testid="reminder-item" data-reminder-id={reminder.id} key={reminder.id}>
                <div><h3>{reminder.title}</h3><p>{formatDate(reminder)}</p><strong>{due ? t("reminderDue") : t("reminderUpcoming")}</strong></div>
                <button className="button button-secondary reminder-delete" type="button" aria-label={`${t("deleteReminder")} ${reminder.title}`} onClick={() => setReminders((current) => current.filter((item) => item.id !== reminder.id))}>{t("deleteReminder")}</button>
              </article>;
            })}
          </div>}
        </section>
        <p className="tool-note">{t("reminderLocalNote")}</p>
      </section>
    </main>
  );
}
