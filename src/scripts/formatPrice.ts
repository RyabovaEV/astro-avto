export function formatPrice(price: number): string {
  const ruFormat = new Intl.NumberFormat("ru-RU");
  return `${ruFormat.format(price)}\u00A0руб.`;
}
