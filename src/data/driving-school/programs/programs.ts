import { z } from "astro/zod";
import { programSchema, type Program } from "@/schemas/program.schema";

const files = import.meta.glob("./*.json", {
  eager: true,
  import: "default",
});

const programIds = programSchema.shape.id.options;

function parseProgram(id: (typeof programIds)[number]): Program {
  const raw = files[`./${id}.json`];
  if (raw === undefined) {
    throw new Error(`Файл программы "${id}.json" не найден`);
  }
  const result = programSchema.safeParse(raw);
  if (!result.success) {
    throw new Error(
      `Ошибка в программе "${id}": ${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}

export const programs: Program[] = programIds.map(parseProgram);
