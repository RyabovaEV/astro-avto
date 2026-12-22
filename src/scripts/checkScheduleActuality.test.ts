import { afterEach, describe, expect, it, vi } from "vitest";
import type { ScheduleMeta } from "@/data/routes/schedule-meta";
import {
  assertScheduleActual,
  getScheduleExpiryIssue,
  getTodayMoscow,
} from "./checkScheduleActuality";

const meta: ScheduleMeta = {
  current: {
    validFrom: "2026-11-01",
    validTo: "2026-12-31",
    dataset: "winter1",
  },
  upcoming: null,
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe("getTodayMoscow", () => {
  it("возвращает московскую дату до полуночи по Москве", () => {
    expect(getTodayMoscow(new Date("2026-12-31T20:59:59Z"))).toBe("2026-12-31");
  });

  it("переходит на следующий день в полночь по Москве", () => {
    expect(getTodayMoscow(new Date("2026-12-31T21:00:00Z"))).toBe("2027-01-01");
  });
});

describe("getScheduleExpiryIssue", () => {
  it("возвращает null до окончания периода", () => {
    expect(getScheduleExpiryIssue(meta, "2026-12-30")).toBeNull();
  });

  it("возвращает null в последний день периода", () => {
    expect(getScheduleExpiryIssue(meta, "2026-12-31")).toBeNull();
  });

  it("возвращает сообщение на следующий день после окончания", () => {
    expect(getScheduleExpiryIssue(meta, "2027-01-01")).toContain(
      "до 2026-12-31",
    );
  });
});

describe("assertScheduleActual", () => {
  it("бросает ошибку при истёкшем периоде, если включён failOnExpired", () => {
    expect(() =>
      assertScheduleActual(meta, { failOnExpired: true, today: "2027-01-01" }),
    ).toThrow("schedule-meta.json");
  });

  it("только предупреждает при истёкшем периоде, если failOnExpired выключен", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    assertScheduleActual(meta, { failOnExpired: false, today: "2027-01-01" });
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it("ничего не делает для актуального периода", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(() =>
      assertScheduleActual(meta, { failOnExpired: true, today: "2026-12-31" }),
    ).not.toThrow();
    expect(warn).not.toHaveBeenCalled();
  });
});
