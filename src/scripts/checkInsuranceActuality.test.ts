import { afterEach, describe, expect, it, vi } from "vitest";
import {
  WARN_BEFORE_DAYS,
  getInsuranceIssue,
  warnIfInsuranceExpiring,
} from "./checkInsuranceActuality";

const policy = {
  number: "TEST123",
  dateEnd: new Date("2027-03-25T00:00:00.000Z"),
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe("getInsuranceIssue", () => {
  it("возвращает null, если до окончания больше порога", () => {
    expect(getInsuranceIssue(policy, "2026-12-23")).toBeNull();
  });

  it("возвращает null, когда остался 31 день", () => {
    expect(getInsuranceIssue(policy, "2027-02-22")).toBeNull();
  });

  it("предупреждает, когда остаётся ровно WARN_BEFORE_DAYS дней", () => {
    expect(WARN_BEFORE_DAYS).toBe(30);
    expect(getInsuranceIssue(policy, "2027-02-23")).toContain(
      "осталось дней: 30",
    );
  });

  it("в последний день действия предупреждает: осталось 0 дней", () => {
    expect(getInsuranceIssue(policy, "2027-03-25")).toContain(
      "осталось дней: 0",
    );
  });

  it("на следующий день после окончания сообщает, что полис истёк", () => {
    const issue = getInsuranceIssue(policy, "2027-03-26");
    expect(issue).toContain("истёк 25.03.2027");
    expect(issue).toContain("TEST123");
  });
});

describe("warnIfInsuranceExpiring", () => {
  it("пишет предупреждение в консоль для истёкшего полиса", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    warnIfInsuranceExpiring(policy, "2027-04-01");
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0]?.[0]).toContain("[insurance]");
  });

  it("молчит, если полис действует достаточно долго", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    warnIfInsuranceExpiring(policy, "2026-12-23");
    expect(warn).not.toHaveBeenCalled();
  });
});
