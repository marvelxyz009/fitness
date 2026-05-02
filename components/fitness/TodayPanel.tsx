"use client";

import { DayTemplate } from "@/constants/fitnessPlan";
import { formatDate, formatDateKey } from "@/utils/date";
import { useFitnessProgress } from "@/hooks/useFitnessProgress";

interface Props {
  template: DayTemplate;
  date: Date;
  weekIndex: number;
}

interface CheckboxProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
  accent?: string;
}

function CheckItem({ label, checked, onToggle, accent = "text-slate-300" }: CheckboxProps) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-3 w-full text-left py-2 px-3 rounded-xl hover:bg-slate-700/40 transition-colors"
    >
      <span
        className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
          checked
            ? "bg-emerald-500 border-emerald-500 shadow-sm shadow-emerald-500/30"
            : "border-slate-500/60"
        }`}
      >
        {checked && (
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </span>
      <span className={`text-sm ${checked ? "line-through text-slate-500" : accent}`}>{label}</span>
    </button>
  );
}

export default function TodayPanel({ template, date, weekIndex }: Props) {
  const dateKey = formatDateKey(date);
  const { progress, toggle, reset, completedCount, totalCount, percentage } =
    useFitnessProgress(dateKey, template.isTrainingDay);

  return (
    <div className="rounded-2xl bg-gradient-to-br from-emerald-950/70 via-slate-800 to-slate-800 border border-emerald-500/40 p-5 mb-6">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-white">Hôm nay cần làm gì</span>
            <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-xs font-bold text-white">
              Live
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            {template.dayNameVi} — {formatDate(date)} — Tuần {weekIndex + 1}
          </p>
          <p className="text-xs text-emerald-400 mt-0.5">
            {template.trainingType}
            {template.isTrainingDay && ` • Tập lúc ${template.workoutTime}`}
          </p>
        </div>
        <button
          onClick={reset}
          className="text-xs text-slate-500 hover:text-slate-300 border border-slate-600/40 rounded-lg px-2 py-1 transition-colors"
        >
          Reset
        </button>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-slate-400">{completedCount}/{totalCount} nhiệm vụ</span>
          <span
            className={`font-bold ${
              percentage === 100
                ? "text-emerald-400"
                : percentage >= 60
                ? "text-amber-400"
                : "text-slate-400"
            }`}
          >
            {percentage}%
          </span>
        </div>
        <div className="h-2 bg-slate-700/60 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              percentage === 100 ? "bg-emerald-500" : percentage >= 60 ? "bg-amber-500" : "bg-slate-500"
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        {percentage === 100 && (
          <p className="text-center text-xs text-emerald-400 mt-1.5 font-semibold">
            Hoàn thành hôm nay!
          </p>
        )}
      </div>

      {/* Checklist */}
      <div className="-mx-1 space-y-0.5">
        <CheckItem label="Đi bộ sáng 07:30" checked={progress.walkMorning} onToggle={() => toggle("walkMorning")} accent="text-amber-300" />
        <CheckItem label="Ăn sáng"           checked={progress.breakfast}  onToggle={() => toggle("breakfast")} />
        <CheckItem label="Ăn trưa"           checked={progress.lunch}      onToggle={() => toggle("lunch")} />
        <CheckItem label="Đi bộ tối 18:00"   checked={progress.walkEvening} onToggle={() => toggle("walkEvening")} accent="text-amber-300" />
        <CheckItem label="Ăn tối"            checked={progress.dinner}     onToggle={() => toggle("dinner")} />
        {template.isTrainingDay && (
          <>
            <CheckItem label="Snack 19:30" checked={progress.snack ?? false} onToggle={() => toggle("snack")} accent="text-emerald-300" />
            <CheckItem
              label={`Tập ${template.trainingType} lúc ${template.workoutTime}`}
              checked={progress.workout}
              onToggle={() => toggle("workout")}
              accent="text-violet-300"
            />
            <CheckItem label="Bữa sau tập" checked={progress.postWorkout ?? false} onToggle={() => toggle("postWorkout")} accent="text-blue-300" />
          </>
        )}
        <CheckItem label="Uống đủ 2L nước" checked={progress.water} onToggle={() => toggle("water")} accent="text-cyan-300" />
      </div>
    </div>
  );
}
