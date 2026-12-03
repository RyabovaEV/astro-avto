import { ISO_DATE_REGEX } from "@/scripts/isoDate";
import { z } from "astro/zod";

const datasetSchema = z.enum([
  "winter1",
  "spring",
  "summer",
  "autumn",
  "winter2",
]);

const schedulePeriodSchema = z
  .object({
    validFrom: z
      .string()
      .regex(ISO_DATE_REGEX, {
        message: "Дата начала должна быть в формате ISO (YYYY-MM-DD)",
      })
      .refine((s) => !Number.isNaN(Date.parse(s))),
    validTo: z
      .string()
      .regex(ISO_DATE_REGEX, {
        message: "Дата окончания должна быть в формате ISO (YYYY-MM-DD)",
      })
      .refine((s) => !Number.isNaN(Date.parse(s))),
    dataset: datasetSchema,
  })
  .refine((data) => data.validTo >= data.validFrom, {
    message: "Дата окончания должна быть не раньше даты начала",
  });

const scheduleMetaSchema = z
  .object({
    current: schedulePeriodSchema,
    upcoming: schedulePeriodSchema.nullable(),
  })
  .refine(
    (meta) => {
      if (meta.upcoming === null) {
        return true;
      }
      return meta.upcoming.validFrom >= meta.current.validTo;
    },
    {
      message:
        "Дата начала следующего периода должна быть после даты окончания текущего периода",
    },
  );

export type SchedulePeriod = z.infer<typeof schedulePeriodSchema>;

export type Dataset = z.infer<typeof datasetSchema>;

export type ScheduleMeta = z.infer<typeof scheduleMetaSchema>;

export const scheduleMeta = scheduleMetaSchema.parse({
  current: {
    validFrom: "2026-10-01",
    validTo: "2026-10-31",
    dataset: "autumn",
  },
  upcoming: {
    validFrom: "2026-11-01",
    validTo: "2026-12-31",
    dataset: "winter1",
  },
});
