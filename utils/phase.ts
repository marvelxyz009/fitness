export interface PhaseConfig {
  phaseNumber: 1 | 2 | 3 | 4;
  nameVi: string;
  color: string;
  kcalTarget: number;
  proteinTarget: number;
  startWeek: number;
  endWeek: number;
}

export const PHASES: PhaseConfig[] = [
  { phaseNumber: 1, nameVi: "Giảm mỡ",             color: "emerald", kcalTarget: 1800, proteinTarget: 120, startWeek: 1,  endWeek: 12 },
  { phaseNumber: 2, nameVi: "Tăng cơ nạc",          color: "blue",    kcalTarget: 2000, proteinTarget: 150, startWeek: 13, endWeek: 24 },
  { phaseNumber: 3, nameVi: "Sức mạnh & Vóc dáng",  color: "violet",  kcalTarget: 2200, proteinTarget: 160, startWeek: 25, endWeek: 40 },
  { phaseNumber: 4, nameVi: "Duy trì",               color: "amber",   kcalTarget: 2000, proteinTarget: 140, startWeek: 41, endWeek: 52 },
];

export interface WeekMeta {
  weekNumber: number;
  phaseNumber: 1 | 2 | 3 | 4;
  phaseNameVi: string;
  phaseColor: string;
  isDeload: boolean;
  variant: "A" | "B" | "C";
  kcalTarget: number;
  proteinTarget: number;
  progressLevel: number;
}

export function getPhase(weekNumber: number): PhaseConfig {
  return PHASES.find((p) => weekNumber >= p.startWeek && weekNumber <= p.endWeek) ?? PHASES[3];
}

// Deload every 6th week: 6, 12, 18, 24, 30, 36, 42, 48
export function isDeloadWeek(weekNumber: number): boolean {
  return weekNumber % 6 === 0;
}

// A/B/C rotation: week 1→A, 2→B, 3→C, 4→A, ...
export function getVariant(weekNumber: number): "A" | "B" | "C" {
  return (["A", "B", "C"] as const)[(weekNumber - 1) % 3];
}

// Increases every 2 weeks within a phase, resets on deload, capped at +4
export function getProgressLevel(weekNumber: number): number {
  if (isDeloadWeek(weekNumber)) return 0;
  const phase = getPhase(weekNumber);
  const weekInPhase = weekNumber - phase.startWeek;
  return Math.min(Math.floor(weekInPhase / 2), 4);
}

export function getWeekMeta(weekIndex: number): WeekMeta {
  const weekNumber = weekIndex + 1;
  const phase = getPhase(weekNumber);
  return {
    weekNumber,
    phaseNumber: phase.phaseNumber,
    phaseNameVi: phase.nameVi,
    phaseColor: phase.color,
    isDeload: isDeloadWeek(weekNumber),
    variant: getVariant(weekNumber),
    kcalTarget: phase.kcalTarget,
    proteinTarget: phase.proteinTarget,
    progressLevel: getProgressLevel(weekNumber),
  };
}
