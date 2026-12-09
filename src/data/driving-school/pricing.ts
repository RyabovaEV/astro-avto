import pricingRow from "./pricing.json";
import { z } from "astro/zod";

export const categorySchema = z.object({
  id: z.enum(["B", "D"]),
  title: z.string().min(1, "Поле обязательно для заполнения"),
  subtitle: z.string(),
  price: z.number().int().positive(),
  duration: z.string(),
});

export const dangerousGoodsSchema = z.object({
  id: z.enum(["initial", "repeat"]),
  title: z.string().min(1, "Поле обязательно для заполнения"),
  details: z.string().min(1, "Поле обязательно для заполнения"),
  price: z.number().int().positive(),
  duration: z.string(),
});

const pricingSchema = z
  .object({
    categories: z.array(categorySchema),
    dangerousGoods: z.array(dangerousGoodsSchema),
    notes: z.object({
      category: z.string().min(1, "Поле обязательно для заполнения"),
      dangerousGoods: z.string().min(1, "Поле обязательно для заполнения"),
    }),
  })
  .refine(
    (data) => {
      const ids = data.categories.map((c) => c.id);
      return new Set(ids).size === ids.length;
    },
    {
      message: "Обнаружены дублирующиеся ID categories",
    },
  )
  .refine(
    (data) => {
      const ids = data.dangerousGoods.map((c) => c.id);
      return new Set(ids).size === ids.length;
    },
    {
      message: "Обнаружены дублирующиеся ID dangerousGoods",
    },
  );

const pricing = pricingSchema.parse(pricingRow);

export type Category = z.infer<typeof categorySchema>;
export type DangerousGoods = z.infer<typeof dangerousGoodsSchema>;

export function getCategory(id: Category["id"]): Category {
  const found = pricing.categories.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Категория ${id} не найдена`);
  }
  return found;
}

export function getDangerousGoodsCourse(
  id: DangerousGoods["id"],
): DangerousGoods {
  const found = pricing.dangerousGoods.find((d) => d.id === id);
  if (!found) {
    throw new Error(`Курс ${id} не найден`);
  }
  return found;
}

export function getPricingNote(key: "category" | "dangerousGoods"): string {
  return pricing.notes[key];
}
