export const FINE_PER_DAY = 0.5;
export const LOAN_PERIOD_DAYS = 14;
const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function calculateDueDate(from: Date, loanDays = LOAN_PERIOD_DAYS): Date {
  return new Date(from.getTime() + loanDays * MS_PER_DAY);
}

export function daysLate(dueAt: Date, returnedAt: Date): number {
  const diffMs = returnedAt.getTime() - dueAt.getTime();
  if (diffMs <= 0) return 0;
  return Math.ceil(diffMs / MS_PER_DAY);
}

export function calculateFine(
  dueAt: Date,
  returnedAt: Date,
  finePerDay = FINE_PER_DAY,
): number {
  const late = daysLate(dueAt, returnedAt);
  return Number((late * finePerDay).toFixed(2));
}
