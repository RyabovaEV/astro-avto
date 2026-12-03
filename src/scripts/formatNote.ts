import type { DayOfWeek } from "@/schemas/route.schema";

const DAY_ORDER = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"] as const;

const DAY_LABELS: Record<DayOfWeek, string> = {
  MON: "пн.",
  TUE: "вт.",
  WED: "ср.",
  THU: "чт.",
  FRI: "пт.",
  SAT: "сб.",
  SUN: "вс.",
};

export function formatNote(
  dayOfWeek: DayOfWeek[],
  comment: string | null,
): string {
  const days = DAY_ORDER.filter((d) => dayOfWeek?.includes(d)).map(
    (d) => DAY_LABELS[d],
  );
  const parts = [days.join(", "), comment].filter(Boolean);
  return parts.join(" · ");
}
