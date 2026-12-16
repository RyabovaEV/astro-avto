export function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length !== 11 || !/^[78]/.test(digits)) return raw;

  const isMobile = digits[1] === "9";
  const code = digits.slice(1, isMobile ? 4 : 6);
  const rest = digits.slice(isMobile ? 4 : 6);

  const local = isMobile
    ? `${rest.slice(0, 3)}-${rest.slice(3, 5)}-${rest.slice(5)}`
    : `${rest.slice(0, 2)}-${rest.slice(2)}`;

  return `+7 (${code}) ${local}`;
}
