export function scrollToActiveTab(): void {
  document
    .querySelectorAll<HTMLElement>("[data-section-tabs]")
    .forEach((list) => {
      const active = list.querySelector<HTMLElement>('[aria-current="page"]');

      if (!active) {
        return;
      }

      const listRect = list.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();

      list.scrollLeft +=
        activeRect.left -
        listRect.left -
        (listRect.width - activeRect.width) / 2;
    });
}
