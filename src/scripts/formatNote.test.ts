import { describe, expect, it } from "vitest";
import { formatNote } from "./formatNote";

describe("formatNote", () => {
  it("возвращает пустую строку без дней и комментария", () => {
    expect(formatNote([], null)).toBe("");
  });

  it("возвращает один день недели", () => {
    expect(formatNote(["MON"], null)).toBe("пн.");
  });

  it("сортирует дни по порядку недели", () => {
    expect(formatNote(["SUN", "WED", "MON"], null)).toBe("пн., ср., вс.");
  });

  it("возвращает только комментарий, если дней нет", () => {
    expect(formatNote([], "р.д.")).toBe("р.д.");
  });

  it("объединяет дни и комментарий через разделитель", () => {
    expect(formatNote(["TUE", "THU"], "Дуняково")).toBe("вт., чт. · Дуняково");
  });

  it("игнорирует пустой комментарий", () => {
    expect(formatNote(["FRI"], "")).toBe("пт.");
  });
});
