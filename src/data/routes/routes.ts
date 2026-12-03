import { z } from "astro/zod";
import type { Dataset } from "./schedule-meta";
import { routeSchema } from "@/schemas/route.schema";

const files = import.meta.glob("/src/data/routes/*.json", {
  eager: true,
  import: "default",
});

console.log(Object.keys(files));

export const scheduleTypeSchema = z.enum(["city", "suburban"]);

export type ScheduleType = z.infer<typeof scheduleTypeSchema>;

export type Route = z.infer<typeof routeSchema>;

const routesByKey: Record<string, unknown> = {};

for (const [path, data] of Object.entries(files)) {
  const fileName = path.split("/").pop();
  if (!fileName) {
    continue;
  }
  const key = fileName.replace(/\.json$/, "");
  routesByKey[key] = data;
}

const routesSchema = z.array(routeSchema);

export function getRoutes(dataset: Dataset, type: ScheduleType): Route[] {
  const key = `${dataset}-${type}`;
  if (!(key in routesByKey)) {
    throw new Error(`Маршруты для набора данных "${key}" не найдены`);
  }
  const result = routesSchema.safeParse(routesByKey[key]);

  if (!result.success) {
    throw new Error(
      `Ошибка валидации маршрутов для набора данных "${key}": ${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}
