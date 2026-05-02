"use client";

import { useState } from "react";
import { DayTemplate } from "@/constants/fitnessPlan";
import { formatDate, formatDateKey, isToday } from "@/utils/date";
import { useFitnessProgress } from "@/hooks/useFitnessProgress";
import MealCard from "./MealCard";
import WorkoutExerciseCard from "./WorkoutExerciseCard";

interface Props {
  template: DayTemplate;
  date: Date;
}

const TRAINING_COLORS: Record<string, string> = {
  "Ngực + Vai": "bg-blue-500/15 border-blue-500/30 text-blue-300",
  "Lưng + Tay": "bg-violet-500/15 border-violet-500/30 text-violet-300",
  "Chân + Core": "bg-orange-500/15 border-orange-500/30 text-orange-300",
  "Full Body": "bg-rose-500/15 border-rose-500/30 text-rose-300",
  "Nghỉ / Đi bộ": "bg-slate-600/30 border-slate-500/30 text-slate-400",
  "Nghỉ hoàn toàn": "bg-slate-700/30 border-slate-600/30 text-slate-500",
};

export default function DailyPlanCard({ template, date }: Props) {
  const [expanded, setExpanded] = useState(false);
  const today = isToday(date);
  const dateKey = formatDateKey(date);
  const { progress, toggle } = useFitnessProgress(dateKey, template.isTrainingDay);
  const workoutDone = progress.workout;
  const trainingBadge =
    TRAINING_COLORS[template.trainingType] ??
    "bg-slate-600/30 border-slate-500/30 text-slate-400";

  return (
    <div
      className={`rounded-2xl border transition-all duration-200 ${
        today
          ? "border-emerald-500/60 bg-gradient-to-br from-emerald-950/60 via-slate-800/80 to-slate-800/80 shadow-lg shadow-emerald-900/20"
          : "border-slate-700/40 bg-slate-800/40"
      }`}
    >
      {/* ── Header — div thay vì button để tránh button-in-button ───────── */}
      <div
        onClick={() => setExpanded((v) => !v)}
        className="w-full cursor-pointer select-none p-4"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Day badge */}
            <div
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl shrink-0 ${
                today
                  ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/30"
                  : "bg-slate-700/60 text-slate-300"
              }`}
            >
              <span className="text-xs font-bold leading-none">{template.dayCode}</span>
              <span className="text-lg font-extrabold leading-tight">{date.getDate()}</span>
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <p className="text-sm font-semibold text-white">{template.dayNameVi}</p>
                {today && (
                  <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-xs font-bold text-white animate-pulse">
                    Hôm nay
                  </span>
                )}
                {template.isDeload && (
                  <span className="rounded-full bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 text-xs font-semibold text-amber-400">
                    Deload
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-0.5">{formatDate(date)}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`hidden sm:inline rounded-full border px-2 py-0.5 text-xs font-medium ${trainingBadge}`}
            >
              {template.trainingType}
            </span>

            {template.isTrainingDay && (
              <button
                onClick={(e) => { e.stopPropagation(); toggle("workout"); }}
                title={workoutDone ? "Bỏ check đã tập" : "Đánh dấu đã tập"}
                className="shrink-0 flex items-center gap-1.5 group"
              >
                {/* Track */}
                <span
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                    workoutDone ? "bg-emerald-500" : "bg-slate-600/70"
                  }`}
                >
                  {/* Thumb */}
                  <span
                    className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform duration-200 ${
                      workoutDone ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </span>
                <span
                  className={`text-xs font-medium transition-colors ${
                    workoutDone ? "text-emerald-400" : "text-slate-500 group-hover:text-slate-300"
                  }`}
                >
                  {workoutDone ? "Đã tập" : "Tập chưa?"}
                </span>
              </button>
            )}

            <span className="text-slate-400 text-lg">{expanded ? "▲" : "▼"}</span>
          </div>
        </div>

        {/* mobile training badge */}
        <span
          className={`sm:hidden mt-2 inline-block rounded-full border px-2 py-0.5 text-xs font-medium ${trainingBadge}`}
        >
          {template.trainingType}
        </span>

        {/* Walk schedule quick-view */}
        <div className="mt-3 flex gap-2 text-xs text-slate-400">
          <span className="rounded-lg bg-slate-700/40 px-2 py-1">🚶 07:30 Đi bộ sáng</span>
          <span className="rounded-lg bg-slate-700/40 px-2 py-1">🚶 18:00 Đi bộ tối</span>
        </div>
      </div>

      {/* ── Expanded detail ──────────────────────────────────────────────── */}
      {expanded && (
        <div className="px-4 pb-4 space-y-4 border-t border-slate-700/30 pt-4">
          {/* Meal */}
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">
              Kế hoạch ăn uống
            </p>
            <MealCard
              breakfast={template.meal.breakfast}
              lunch={template.meal.lunch}
              dinner={template.meal.dinner}
              snack1930={template.meal.snack1930}
              postWorkout={template.meal.postWorkout}
              isTrainingDay={template.isTrainingDay}
            />
          </div>

          {/* Workout */}
          {template.isTrainingDay && template.workout.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">
                Lịch tập
              </p>
              <WorkoutExerciseCard
                exercises={template.workout}
                trainingType={template.trainingType}
              />
            </div>
          )}

          {!template.isTrainingDay && (
            <div className="rounded-xl bg-slate-700/20 border border-slate-700/30 p-3 text-center">
              <p className="text-sm text-slate-400">
                {template.trainingType === "Nghỉ hoàn toàn"
                  ? "Ngày nghỉ hoàn toàn — phục hồi cơ thể, ngủ đủ giấc"
                  : "Ngày nghỉ tập — chỉ đi bộ nhẹ, giãn cơ"}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
