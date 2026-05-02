import { DayTemplate, DAY_META, TOTAL_WEEKS } from "@/constants/fitnessPlan";
import { getWeekMeta, WeekMeta } from "@/utils/phase";
import { getWorkoutForDay } from "@/constants/workoutPools";
import { getMealForDay } from "@/constants/mealPools";

export interface GeneratedWeekPlan {
  meta: WeekMeta;
  days: DayTemplate[];
}

let _cache: GeneratedWeekPlan[] | null = null;

function buildWeek(weekIndex: number): GeneratedWeekPlan {
  const meta = getWeekMeta(weekIndex);
  const days: DayTemplate[] = DAY_META.map((dayMeta, dayIndex) => ({
    dayIndex,
    ...dayMeta,
    workoutTime: "20:00",
    isDeload: meta.isDeload || undefined,
    phaseNumber: meta.phaseNumber,
    meal: getMealForDay(dayIndex, meta),
    workout: getWorkoutForDay(dayIndex, meta),
  }));
  return { meta, days };
}

export function getYearPlan(): GeneratedWeekPlan[] {
  if (!_cache) {
    _cache = Array.from({ length: TOTAL_WEEKS }, (_, i) => buildWeek(i));
  }
  return _cache;
}

export function getWeekPlan(weekIndex: number): GeneratedWeekPlan {
  return getYearPlan()[weekIndex];
}
