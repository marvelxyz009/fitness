"use client";

import { useState, useEffect, useCallback } from "react";
import {
  DayTemplate,
  FitnessWeekOverride,
  FitnessWeekOverridesMap,
} from "@/constants/fitnessPlan";
import { applyWeekOverride } from "@/utils/deepMerge";
import { getWeekPlan } from "@/utils/generateYearPlan";
import { WeekMeta } from "@/utils/phase";

const STORAGE_KEY = "fitness-week-overrides";

export function useWeeklyPlanOverrides() {
  const [overrides, setOverrides] = useState<FitnessWeekOverridesMap>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setOverrides(JSON.parse(raw) as FitnessWeekOverridesMap);
    } catch {
      // ignore
    }
  }, []);

  const persist = useCallback((next: FitnessWeekOverridesMap) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const saveWeekOverride = useCallback(
    (override: FitnessWeekOverride) => {
      const hasData =
        (override.mealOverrides && Object.keys(override.mealOverrides).length > 0) ||
        (override.workoutOverrides && Object.keys(override.workoutOverrides).length > 0);

      setOverrides((prev) => {
        const next = { ...prev };
        if (hasData) {
          next[override.weekNumber] = override;
        } else {
          delete next[override.weekNumber];
        }
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const resetWeekOverride = useCallback(
    (weekNumber: number) => {
      setOverrides((prev) => {
        const next = { ...prev };
        delete next[weekNumber];
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const getFinalWeekPlan = useCallback(
    (weekIndex: number): DayTemplate[] => {
      const baseDays = getWeekPlan(weekIndex).days;
      return applyWeekOverride(baseDays, overrides[weekIndex]);
    },
    [overrides]
  );

  const getWeekMeta = useCallback(
    (weekIndex: number): WeekMeta => getWeekPlan(weekIndex).meta,
    []
  );

  const hasOverride = useCallback(
    (weekIndex: number): boolean => !!overrides[weekIndex],
    [overrides]
  );

  return { saveWeekOverride, resetWeekOverride, getFinalWeekPlan, getWeekMeta, hasOverride };
}
