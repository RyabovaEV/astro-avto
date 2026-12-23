import { getTodayMoscow } from "./checkScheduleActuality";
import { formatDate, toISODate } from "./formatDate";

export const WARN_BEFORE_DAYS = 30;

const MS_PER_DAY = 24 * 60 * 60 * 1000;

interface InsurancePolicy {
  number: string;
  dateEnd: Date;
}

export function getInsuranceIssue(
  policy: InsurancePolicy,
  today: string = getTodayMoscow(),
): string | null {
  const end = toISODate(policy.dateEnd);
  const endLabel = formatDate(policy.dateEnd);

  if (today > end) {
    return `Страховой полис № ${policy.number} истёк ${endLabel}. Обновите insurance.json в CRM.`;
  }

  const daysLeft = Math.round(
    (Date.parse(end) - Date.parse(today)) / MS_PER_DAY,
  );
  if (daysLeft <= WARN_BEFORE_DAYS) {
    return `Страховой полис № ${policy.number} истекает ${endLabel}, осталось дней: ${daysLeft}. Подготовьте новые данные в CRM.`;
  }

  return null;
}

export function warnIfInsuranceExpiring(
  policy: InsurancePolicy,
  today?: string,
): void {
  const issue = getInsuranceIssue(policy, today);
  if (issue) {
    console.warn(`[insurance] ${issue}`);
  }
}
