export function cleanPhoneNumber(number: string): string {
  const cleaned = number.replace(/[^\d+]/g, "");
  return cleaned.startsWith("8") ? `+7${cleaned.slice(1)}` : cleaned;
}
