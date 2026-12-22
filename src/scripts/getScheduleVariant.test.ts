import { describe, expect, it } from "vitest";
import { getScheduleVariant } from "./getScheduleVariant";

describe("getScheduleVariant", () => {
  it("без будущего периода всегда возвращает current", () => {
    expect(getScheduleVariant("2026-12-22", null)).toBe("current");
  });

  it("до начала будущего периода возвращает current", () => {
    expect(getScheduleVariant("2026-12-31", "2027-01-01")).toBe("current");
  });

  it("в день начала будущего периода возвращает upcoming", () => {
    expect(getScheduleVariant("2027-01-01", "2027-01-01")).toBe("upcoming");
  });

  it("после начала будущего периода возвращает upcoming", () => {
    expect(getScheduleVariant("2027-02-15", "2027-01-01")).toBe("upcoming");
  });

  it.each(["22.12.2026", "2026-12-22T00:00:00Z", "", "2026-1-5"])(
    "бросает ошибку для некорректного today: %j",
    (today) => {
      expect(() => getScheduleVariant(today, null)).toThrow("today");
    },
  );

  it("бросает ошибку для некорректного validFrom", () => {
    expect(() => getScheduleVariant("2026-12-22", "01.01.2027")).toThrow(
      "validFrom",
    );
  });
});
