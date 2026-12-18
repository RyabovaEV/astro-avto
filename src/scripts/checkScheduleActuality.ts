import type { ScheduleMeta } from "@/data/routes/schedule-meta";

const moscowDateFormatter = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Moscow",
});

export function getTodayMoscow(now: Date = new Date()): string {
  return moscowDateFormatter.format(now);
}

export function getScheduleExpiryIssue(
  meta: ScheduleMeta,
  today: string = getTodayMoscow(),
): string | null {
  const { validTo, dataset } = meta.current;
  if (today <= validTo) {
    return null;
  }
  return `Расписание "${dataset}" действовало до ${validTo}, сегодня ${today}. Обновите schedule-meta.json в CRM.`;
}

export function assertScheduleActual(
  meta: ScheduleMeta,
  options: { failOnExpired: boolean; today?: string },
): void {
  const issue = getScheduleExpiryIssue(meta, options.today);
  if (!issue) {
    return;
  }
  if (options.failOnExpired) {
    throw new Error(issue);
  }
  console.warn(`[schedule] ${issue}`);
}
