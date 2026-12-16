import vacanciesRow from "./vacancies.json";
import { z } from "astro/zod";

const vacancySchema = z.object({
  vacancy: z.string().trim().min(1),
  conditions: z.array(z.string().trim().min(1)).min(1),
});

export type Vacancy = z.infer<typeof vacancySchema>;

export const vacancies = z.array(vacancySchema).parse(vacanciesRow);
