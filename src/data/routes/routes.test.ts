import { describe, expect, it } from "vitest";
import { getRoutes, type ScheduleType } from "./routes";
import { scheduleMeta, type Dataset } from "./schedule-meta";

const datasets: Dataset[] = [
  "winter1",
  "spring",
  "summer",
  "autumn",
  "winter2",
];
const types: ScheduleType[] = ["city", "suburban"];

describe("getRoutes: данные из CRM", () => {
  describe.each(datasets.flatMap((d) => types.map((t) => [d, t] as const)))(
    "%s-%s",
    (dataset, type) => {
      it("файл существует и проходит проверку схемой", () => {
        expect(() => getRoutes(dataset, type)).not.toThrow();
      });
    },
  );

  it.each(types)("наборы из schedule-meta.json не пустые: %s", (type) => {
    expect(
      getRoutes(scheduleMeta.current.dataset, type).length,
    ).toBeGreaterThan(0);
    if (scheduleMeta.upcoming) {
      expect(
        getRoutes(scheduleMeta.upcoming.dataset, type).length,
      ).toBeGreaterThan(0);
    }
  });

  it("бросает ошибку для несуществующего набора данных", () => {
    expect(() => getRoutes("winter3" as Dataset, "city")).toThrow("не найдены");
  });
});
