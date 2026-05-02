import { START_DATE, TOTAL_WEEKS } from "@/constants/fitnessPlan";

export function getStartDate(): Date {
  const [y, m, d] = START_DATE.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function getWeekDates(weekIndex: number): Date[] {
  const base = getStartDate();
  const weekStart = new Date(base);
  weekStart.setDate(base.getDate() + weekIndex * 7);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    return d;
  });
}

export function getCurrentWeekIndex(): number {
  const today = new Date();
  const start = getStartDate();
  const diffDays = Math.floor((today.getTime() - start.getTime()) / 86400000);
  if (diffDays < 0 || diffDays >= TOTAL_WEEKS * 7) return 0;
  return Math.floor(diffDays / 7);
}

export interface TodayInfo {
  weekIndex: number;
  dayIndex: number; // 0=Mon…6=Sun
  date: Date;
  isInRange: boolean;
}

export function getTodayInfo(): TodayInfo {
  const today = new Date();
  const start = getStartDate();
  const diffDays = Math.floor((today.getTime() - start.getTime()) / 86400000);
  const isInRange = diffDays >= 0 && diffDays < TOTAL_WEEKS * 7;
  return {
    weekIndex: isInRange ? Math.floor(diffDays / 7) : 0,
    dayIndex:  isInRange ? diffDays % 7 : 0,
    date: today,
    isInRange,
  };
}

export function formatDate(date: Date): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${date.getFullYear()}`;
}

export function formatDateKey(date: Date): string {
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${mm}-${dd}`;
}

export function isToday(date: Date): boolean {
  const t = new Date();
  return (
    date.getDate() === t.getDate() &&
    date.getMonth() === t.getMonth() &&
    date.getFullYear() === t.getFullYear()
  );
}

export function getDateRangeLabel(weekIndex: number): string {
  const dates = getWeekDates(weekIndex);
  return `${formatDate(dates[0])} – ${formatDate(dates[6])}`;
}
