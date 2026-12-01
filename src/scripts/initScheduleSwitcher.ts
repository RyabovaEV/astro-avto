import { getScheduleVariant, type ScheduleVariant } from "./getScheduleVariant";
import { getTodayDate } from "./getTodayDate";

export function initScheduleSwitcher() {
  const root = document.querySelector<HTMLElement>("[data-schedule-root]");

  if (!root) {
    return;
  }

  const validFrom = root.dataset.upcomingFrom || null;
  const current = root.querySelector<HTMLElement>(
    '[data-schedule-variant="current"]',
  );
  const upcoming = root.querySelector<HTMLElement>(
    '[data-schedule-variant="upcoming"]',
  );
  const tabs = root.querySelector<HTMLElement>("[data-schedule-tabs]");
  const buttons = root.querySelectorAll<HTMLButtonElement>(
    "[data-schedule-tab]",
  );

  if (!current || !upcoming) {
    return;
  }

  let variant: ScheduleVariant = "current";

  try {
    variant = getScheduleVariant(getTodayDate(), validFrom ?? null);
  } catch (error) {
    console.error(error);
  }

  const showVariant = (next: ScheduleVariant) => {
    current.hidden = next !== "current";
    upcoming.hidden = next !== "upcoming";

    buttons.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.scheduleTab === next),
      );
    });
  };

  showVariant(variant);

  if (tabs) {
    tabs.hidden = variant === "upcoming";
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const buttonVariant = button.dataset.scheduleTab;
      if (buttonVariant === "current" || buttonVariant === "upcoming")
        showVariant(buttonVariant);
    });
  });
}
