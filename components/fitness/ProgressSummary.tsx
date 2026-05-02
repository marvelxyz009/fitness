"use client";

import { useEffect, useState } from "react";
import { getWeekDates, formatDateKey } from "@/utils/date";
import { loadAllProgress } from "@/hooks/useFitnessProgress";
import { DAY_META } from "@/constants/fitnessPlan";

interface Props {
  weekIndex: number;
}

export default function ProgressSummary({ weekIndex }: Props) {
  const [scores, setScores] = useState<Record<string, number>>({});

  useEffect(() => {
    const dates = getWeekDates(weekIndex);
    const keys = dates.map((d) => formatDateKey(d));
    setScores(loadAllProgress(keys));
  }, [weekIndex]);

  const dates = getWeekDates(weekIndex);
  const weekAvg =
    dates.length > 0
      ? Math.round(
          dates.reduce((s, d) => s + (scores[formatDateKey(d)] ?? 0), 0) / dates.length
        )
      : 0;

  return (
    <div className="rounded-2xl bg-slate-800/60 border border-slate-700/40 p-4 mb-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-white">Tiến độ tuần {weekIndex + 1}</p>
        <span
          className={`text-sm font-bold ${
            weekAvg >= 80
              ? "text-emerald-400"
              : weekAvg >= 50
              ? "text-amber-400"
              : "text-slate-400"
          }`}
        >
          TB: {weekAvg}%
        </span>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {dates.map((d, i) => {
          const key = formatDateKey(d);
          const pct = scores[key] ?? 0;
          const meta = DAY_META[i];
          const color =
            pct >= 80
              ? "bg-emerald-500"
              : pct >= 40
              ? "bg-amber-500"
              : pct > 0
              ? "bg-slate-500"
              : "bg-slate-700/60";

          return (
            <div key={key} className="flex flex-col items-center gap-1">
              <p className="text-xs text-slate-500">{meta.dayCode}</p>
              <div className="w-full rounded-lg overflow-hidden bg-slate-700/40" style={{ height: 48 }}>
                <div
                  className={`w-full ${color} transition-all duration-500 rounded-lg`}
                  style={{ height: `${pct}%`, marginTop: `${100 - pct}%` }}
                />
              </div>
              <p className="text-xs text-slate-500">{pct > 0 ? `${pct}%` : "—"}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
