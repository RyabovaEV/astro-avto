import { z } from "astro/zod";

const hoursSchema = z.union([
  z.number().int().nonnegative(),
  z.string().min(1),
]);

const subjectSchema = z.object({
  name: z.string().min(1),
  total: hoursSchema,
  theory: hoursSchema,
  practice: hoursSchema,
  exam: z.enum(["Зачет", "КЗ"]).nullable(),
});

const sectionSchema = z.object({
  title: z.string().min(1),
  subjects: z.array(subjectSchema).min(1),
});

export const programSchema = z.object({
  id: z.enum(["B", "BD", "CD"]),
  title: z.string().min(1),
  sections: z.array(sectionSchema).min(1),
  summary: z.object({
    total: hoursSchema,
    theory: hoursSchema,
    practice: hoursSchema,
  }),
});

export type Hours = z.infer<typeof hoursSchema>;
export type Subject = z.infer<typeof subjectSchema>;
export type Section = z.infer<typeof sectionSchema>;
export type Program = z.infer<typeof programSchema>;
