export const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export interface MonthlyEntityDatum {
  month: string;
  clinics: number;
  diagnostic: number;
  doctors: number;
}

export function emptyMonthlySeries(): MonthlyEntityDatum[] {
  return MONTH_LABELS.map((month) => ({
    month,
    clinics: 0,
    diagnostic: 0,
    doctors: 0,
  }));
}
