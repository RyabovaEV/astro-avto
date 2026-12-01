const formatter = new Intl.DateTimeFormat("ru-RU", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(date: Date): string {
  return formatter.format(date);
}

export function toISODate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function formatPeriod(
  start: string,
  end: string,
): { start: string; end: string } {
  const formatStartDate = formatDate(new Date(start));
  const formatEndDate = formatDate(new Date(end));
  return { start: formatStartDate, end: formatEndDate };
}
