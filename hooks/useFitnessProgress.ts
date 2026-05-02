"use client";

import { useState, useEffect, useCallback } from "react";

export interface DayProgress {
  walkMorning: boolean;
  breakfast: boolean;
  lunch: boolean;
  walkEvening: boolean;
  dinner: boolean;
  workout: boolean;
  water: boolean;
  snack?: boolean;
  postWorkout?: boolean;
}

const STORAGE_PREFIX = "fitness-progress-";

function buildDefault(isTrainingDay: boolean): DayProgress {
  return {
    walkMorning: false,
    breakfast: false,
    lunch: false,
    walkEvening: false,
    dinner: false,
    workout: false,
    water: false,
    snack: isTrainingDay ? false : undefined,
    postWorkout: isTrainingDay ? false : undefined,
  };
}

export function useFitnessProgress(dateKey: string, isTrainingDay: boolean) {
  const storageKey = `${STORAGE_PREFIX}${dateKey}`;

  // Always init with default so server and client first-render match (no hydration mismatch).
  // localStorage is loaded in useEffect, which only runs on the client after hydration.
  const [progress, setProgress] = useState<DayProgress>(() =>
    buildDefault(isTrainingDay)
  );

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      setProgress(raw ? (JSON.parse(raw) as DayProgress) : buildDefault(isTrainingDay));
    } catch {
      setProgress(buildDefault(isTrainingDay));
    }
  }, [storageKey, isTrainingDay]);

  // Save explicitly inside toggle/reset instead of a write-effect,
  // so we never accidentally overwrite storage during the load phase.
  const toggle = useCallback(
    (key: keyof DayProgress) => {
      setProgress((prev) => {
        const next = { ...prev, [key]: !prev[key] };
        try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch {}
        return next;
      });
    },
    [storageKey]
  );

  const reset = useCallback(() => {
    const fresh = buildDefault(isTrainingDay);
    setProgress(fresh);
    try { localStorage.removeItem(storageKey); } catch {}
  }, [isTrainingDay, storageKey]);

  const definedEntries = Object.entries(progress).filter(([, v]) => v !== undefined);
  const completedCount = definedEntries.filter(([, v]) => v === true).length;
  const totalCount = definedEntries.length;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return { progress, toggle, reset, completedCount, totalCount, percentage };
}

export function loadAllProgress(dateKeys: string[]): Record<string, number> {
  if (typeof window === "undefined") return {};
  const result: Record<string, number> = {};
  for (const key of dateKeys) {
    try {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}${key}`);
      if (!raw) { result[key] = 0; continue; }
      const p = JSON.parse(raw) as DayProgress;
      const entries = Object.entries(p).filter(([, v]) => v !== undefined);
      const done = entries.filter(([, v]) => v === true).length;
      result[key] = entries.length > 0 ? Math.round((done / entries.length) * 100) : 0;
    } catch {
      result[key] = 0;
    }
  }
  return result;
}
