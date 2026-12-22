import { describe, expect, it } from "vitest";
import { parseScheduleMeta, scheduleMeta } from "./schedule-meta";

const valid = {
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
};

describe("parseScheduleMeta", () => {
  it("принимает корректные данные", () => {
    expect(parseScheduleMeta(valid)).toEqual(valid);
  });

  it("принимает upcoming: null", () => {
    expect(parseScheduleMeta({ ...valid, upcoming: null }).upcoming).toBeNull();
  });

  it("отклоняет отсутствующий ключ upcoming", () => {
    expect(() => parseScheduleMeta({ current: valid.current })).toThrow(
      "schedule-meta.json",
    );
  });

  it.each(["2026-02-31", "31.10.2026", "2026-10-31T00:00:00Z"])(
    "отклоняет некорректную дату: %s",
    (validTo) => {
      expect(() =>
        parseScheduleMeta({ ...valid, current: { ...valid.current, validTo } }),
      ).toThrow("YYYY-MM-DD");
    },
  );

  it("отклоняет период, где конец раньше начала", () => {
    expect(() =>
      parseScheduleMeta({
        ...valid,
        current: { ...valid.current, validTo: "2026-09-01" },
      }),
    ).toThrow("не раньше");
  });

  it("отклоняет перекрытие периодов в один день", () => {
    expect(() =>
      parseScheduleMeta({
        ...valid,
        upcoming: { ...valid.upcoming, validFrom: "2026-10-31" },
      }),
    ).toThrow("после окончания текущего");
  });

  it("отклоняет неизвестный набор данных", () => {
    expect(() =>
      parseScheduleMeta({
        ...valid,
        upcoming: { ...valid.upcoming, dataset: "winter3" },
      }),
    ).toThrow("schedule-meta.json");
  });

  it("отклоняет не объект", () => {
    expect(() => parseScheduleMeta(null)).toThrow("schedule-meta.json");
  });
});

describe("schedule-meta.json", () => {
  it("проходит проверку схемой", () => {
    expect(scheduleMeta.current.dataset).toBeTypeOf("string");
  });
});
