import { z } from "astro/zod";

const dayOfWeekEnum = z.enum(["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]);

const departureSchema = z.object({
  time: z.string(),
  dayOfWeek: z.array(dayOfWeekEnum),
  comment: z.string().nullable(),
});

const commentSchema = z.object({
  text: z.string(),
  times: z.array(z.string()),
});

export const routeSchema = z.object({
  id: z.string(),
  number: z.string(),
  name: z.string(),
  isCircular: z.boolean(),
  departuresFromStart: z.array(departureSchema),
  departuresFromEnd: z.array(departureSchema),
  comments: z.array(commentSchema),
});

export type DayOfWeek = z.infer<typeof dayOfWeekEnum>;
export type Departure = z.infer<typeof departureSchema>;
export type Comment = z.infer<typeof commentSchema>;
export type Route = z.infer<typeof routeSchema>;
