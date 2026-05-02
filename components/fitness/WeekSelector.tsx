"use client";

import { getDateRangeLabel } from "@/utils/date";
import { TOTAL_WEEKS } from "@/constants/fitnessPlan";
import { WeekMeta } from "@/utils/phase";

const PHASE_COLORS: Record<number, string> = {
  1: "text-emerald-400",
  2: "text-blue-400",
  3: "text-violet-400",
  4: "text-amber-400",
};

interface Props {
  weekIndex: number;
  onChange: (week: number) => void;
  weekMeta?: WeekMeta;
}

export default function WeekSelector({ weekIndex, onChange, weekMeta }: Props) {
  const phaseColor = PHASE_COLORS[weekMeta?.phaseNumber ?? 1];

  return (
    <div className="rounded-2xl bg-slate-800/60 border border-slate-700/40 p-4 mb-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <button
          onClick={() => onChange(Math.max(0, weekIndex - 1))}
          disabled={weekIndex === 0}
          className="flex items-center gap-1.5 rounded-xl bg-slate-700/60 border border-slate-600/40 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          ← Tuần trước
        </button>

        <div className="text-center flex-1 min-w-0">
          <p className="text-xs text-slate-500 mb-0.5">Đang xem</p>
          <p className="text-base font-bold text-white">
            Tuần {weekIndex + 1}
            <span className="text-slate-400 font-normal"> / {TOTAL_WEEKS}</span>
          </p>
          <p className="text-xs text-emerald-400 mt-0.5">{getDateRangeLabel(weekIndex)}</p>
          {weekMeta && (
            <p className={`text-xs mt-0.5 font-medium ${phaseColor}`}>
              GĐ {weekMeta.phaseNumber} — {weekMeta.phaseNameVi}
              {weekMeta.isDeload && <span className="ml-1 text-amber-400 font-bold">· Deload</span>}
            </p>
          )}
        </div>

        <button
          onClick={() => onChange(Math.min(TOTAL_WEEKS - 1, weekIndex + 1))}
          disabled={weekIndex === TOTAL_WEEKS - 1}
          className="flex items-center gap-1.5 rounded-xl bg-slate-700/60 border border-slate-600/40 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          Tuần sau →
        </button>
      </div>

      <div className="mt-3">
        <select
          value={weekIndex}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full rounded-xl bg-slate-700/50 border border-slate-600/40 px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
        >
          {Array.from({ length: TOTAL_WEEKS }, (_, i) => (
            <option key={i} value={i}>
              Tuần {i + 1} — {getDateRangeLabel(i)}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
