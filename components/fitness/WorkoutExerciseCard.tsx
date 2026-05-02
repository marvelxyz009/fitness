"use client";

import { Exercise } from "@/constants/fitnessPlan";

const EQUIPMENT_COLOR: Record<string, string> = {
  "Không dụng cụ": "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  "Tạ tay": "text-amber-400 bg-amber-500/10 border-amber-500/20",
  "Dây kháng lực": "text-violet-400 bg-violet-500/10 border-violet-500/20",
  "Ghế/bề mặt cứng": "text-blue-400 bg-blue-500/10 border-blue-500/20",
  "Tạ tay tuỳ chọn": "text-slate-300 bg-slate-500/10 border-slate-500/20",
};

interface Props {
  exercises: Exercise[];
  trainingType: string;
}

export default function WorkoutExerciseCard({ exercises, trainingType }: Props) {
  if (exercises.length === 0) return null;

  return (
    <div className="rounded-xl bg-slate-800/50 border border-slate-700/30 p-3">
      <p className="text-xs font-semibold text-violet-400 uppercase tracking-widest mb-3">
        🏋️ {trainingType} — 20:00
      </p>

      <div className="space-y-2">
        {exercises.map((ex) => {
          const eqClass =
            EQUIPMENT_COLOR[ex.equipment] ??
            "text-slate-300 bg-slate-500/10 border-slate-500/20";
          return (
            <div
              key={ex.id}
              className="rounded-lg bg-slate-700/40 border border-slate-600/20 p-3"
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div>
                  <p className="text-sm font-semibold text-white">{ex.name}</p>
                  <p className="text-xs text-slate-400">{ex.nameVi}</p>
                </div>
                <span className="shrink-0 rounded-full px-2 py-0.5 text-xs font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-500/25">
                  {ex.sets}
                </span>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed mb-2">{ex.description}</p>

              <div className="flex flex-wrap gap-1.5">
                <span className="rounded-full bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 text-xs text-rose-400">
                  {ex.muscleGroup}
                </span>
                <span
                  className={`rounded-full border px-2 py-0.5 text-xs ${eqClass}`}
                >
                  {ex.equipment}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
