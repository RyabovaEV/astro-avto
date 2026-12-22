import { describe, expect, it } from "vitest";
import { formatDate, formatPeriod, toISODate } from "./formatDate";
import { formatPrice } from "./formatPrice";

describe("formatDate", () => {
  it("форматирует дату как ДД.ММ.ГГГГ", () => {
    expect(formatDate(new Date("2026-12-31"))).toBe("31.12.2026");
  });

  it("не зависит от часового пояса: полночь UTC остаётся тем же днём", () => {
    expect(formatDate(new Date("2027-01-01T00:00:00Z"))).toBe("01.01.2027");
  });
});

describe("toISODate", () => {
  it("возвращает дату в формате ГГГГ-ММ-ДД", () => {
    expect(toISODate(new Date("2026-12-31T10:00:00Z"))).toBe("2026-12-31");
  });
});

describe("formatPeriod", () => {
  it("форматирует начало и конец периода", () => {
    expect(formatPeriod("2026-11-01", "2026-12-31")).toEqual({
      start: "01.11.2026",
      end: "31.12.2026",
    });
  });
});

describe("formatPrice", () => {
  it("разделяет разряды и добавляет неразрывный пробел перед «руб.»", () => {
    expect(formatPrice(55000)).toMatch(/^55\s000\u00A0руб\.$/);
  });
});
