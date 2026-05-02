"use client";

import { WeekMeta } from "@/utils/phase";

const PHASE_COLORS: Record<string, { ring: string; text: string; bg: string }> = {
  emerald: { ring: "border-emerald-500/40", text: "text-emerald-400", bg: "bg-emerald-500/15" },
  blue:    { ring: "border-blue-500/40",    text: "text-blue-400",    bg: "bg-blue-500/15"    },
  violet:  { ring: "border-violet-500/40",  text: "text-violet-400",  bg: "bg-violet-500/15"  },
  amber:   { ring: "border-amber-500/40",   text: "text-amber-400",   bg: "bg-amber-500/15"   },
};

interface Props {
  meta?: WeekMeta;
}

export default function FitnessHeader({ meta }: Props) {
  const c = PHASE_COLORS[meta?.phaseColor ?? "emerald"];

  return (
    <header className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-700/50 p-6 mb-6">
      <div className="pointer-events-none absolute -top-10 -right-10 w-48 h-48 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Fitness Planner
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Ăn uống&nbsp;•&nbsp;Đi bộ&nbsp;•&nbsp;Tập luyện&nbsp;•&nbsp;Theo dõi 1 năm
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-medium">
          <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-emerald-400">
            Start: 04/05/2026
          </span>
          <span className="rounded-full bg-violet-500/15 border border-violet-500/30 px-3 py-1 text-violet-400">
            52 tuần
          </span>
        </div>
      </div>

      {meta && (
        <div className={`relative mt-4 rounded-xl border p-3 ${c.bg} ${c.ring}`}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className={`text-sm font-semibold ${c.text}`}>
              Giai đoạn {meta.phaseNumber} — {meta.phaseNameVi}
            </span>
            {meta.isDeload && (
              <span className="rounded-full bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 text-xs font-bold text-amber-400">
                Tuần deload
              </span>
            )}
            <span className="ml-auto text-xs text-slate-400 tabular-nums">
              {meta.kcalTarget} kcal&nbsp;·&nbsp;{meta.proteinTarget}g protein / ngày
            </span>
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Variant {meta.variant}&nbsp;·&nbsp;Mức tăng tải: +{meta.progressLevel}
          </div>
        </div>
      )}
    </header>
  );
}
