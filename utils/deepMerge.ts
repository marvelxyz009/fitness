import { DayMeal, DayTemplate, FitnessWeekOverride } from "@/constants/fitnessPlan";

export function applyWeekOverride(
  baseDays: DayTemplate[],
  override: FitnessWeekOverride | undefined
): DayTemplate[] {
  if (!override) return baseDays;

  return baseDays.map((tmpl) => {
    const key = String(tmpl.dayIndex);
    const mOvr = override.mealOverrides?.[key];
    const wOvr = override.workoutOverrides?.[key];

    const exercises = wOvr?.exercises ?? tmpl.workout;
    const isTrainingDay =
      wOvr?.exercises !== undefined ? exercises.length > 0 : tmpl.isTrainingDay;

    const mergedMeal: DayMeal = {
      breakfast:   mOvr?.breakfast   ?? tmpl.meal.breakfast,
      lunch:       mOvr?.lunch       ?? tmpl.meal.lunch,
      dinner:      mOvr?.dinner      ?? tmpl.meal.dinner,
      snack1930:   "snack1930"   in (mOvr ?? {}) ? mOvr!.snack1930   : tmpl.meal.snack1930,
      postWorkout: "postWorkout" in (mOvr ?? {}) ? mOvr!.postWorkout : tmpl.meal.postWorkout,
    };

    return {
      ...tmpl,
      isTrainingDay,
      trainingType: wOvr?.trainingType ?? tmpl.trainingType,
      workoutTime:  wOvr?.workoutTime  ?? tmpl.workoutTime,
      meal:    mergedMeal,
      workout: exercises,
    };
  });
}
