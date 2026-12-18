import rawScheduleMeta from "./schedule-meta.json";
import { z } from "astro/zod";

const datasetSchema = z.enum([
  "winter1",
  "spring",
  "summer",
  "autumn",
  "winter2",
]);

const isoDateSchema = z.iso.date({
  error: "Дата должна быть в формате YYYY-MM-DD",
});

const schedulePeriodSchema = z
  .object({
    validFrom: isoDateSchema,
    validTo: isoDateSchema,
    dataset: datasetSchema,
  })
  .refine((data) => data.validTo >= data.validFrom, {
    error: "Дата окончания должна быть не раньше даты начала",
    path: ["validTo"],
  });

const scheduleMetaSchema = z
  .object({
    current: schedulePeriodSchema,
    upcoming: schedulePeriodSchema.nullable(),
  })
  .refine(
    (meta) =>
      meta.upcoming === null || meta.upcoming.validFrom > meta.current.validTo,
    {
      error: "Следующий период должен начинаться после окончания текущего",
      path: ["upcoming", "validFrom"],
    },
  );

export type SchedulePeriod = z.infer<typeof schedulePeriodSchema>;
export type Dataset = z.infer<typeof datasetSchema>;
export type ScheduleMeta = z.infer<typeof scheduleMetaSchema>;

export function parseScheduleMeta(raw: unknown): ScheduleMeta {
  const result = scheduleMetaSchema.safeParse(raw);
  if (!result.success) {
    throw new Error(
      `Ошибка в schedule-meta.json:\n${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}

export const scheduleMeta = parseScheduleMeta(rawScheduleMeta);
