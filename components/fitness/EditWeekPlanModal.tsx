"use client";

import { useState, useCallback } from "react";
import {
  DayTemplate,
  DayMeal,
  MealItem,
  Exercise,
  FitnessWeekOverride,
  DayWorkoutPlan,
  getDayTemplate,
} from "@/constants/fitnessPlan";
import { DAY_META } from "@/constants/fitnessPlan";

// ─── Local edit types ─────────────────────────────────────────────────────────

interface EditMeal {
  breakfast: MealItem[];
  lunch: MealItem[];
  dinner: MealItem[];
  snack1930: MealItem[];
  postWorkout: MealItem[];
}

interface EditWorkout {
  trainingType: string;
  workoutTime: string;
  exercises: Exercise[];
  isTrainingDay: boolean;
}

interface EditDayState {
  meal: EditMeal;
  workout: EditWorkout;
}

// ─── Clone helpers ────────────────────────────────────────────────────────────

function cloneWeekState(plan: DayTemplate[]): EditDayState[] {
  return plan.map((t) => ({
    meal: {
      breakfast:   JSON.parse(JSON.stringify(t.meal.breakfast)),
      lunch:       JSON.parse(JSON.stringify(t.meal.lunch)),
      dinner:      JSON.parse(JSON.stringify(t.meal.dinner)),
      snack1930:   JSON.parse(JSON.stringify(t.meal.snack1930   ?? [])),
      postWorkout: JSON.parse(JSON.stringify(t.meal.postWorkout ?? [])),
    },
    workout: {
      trainingType: t.trainingType,
      workoutTime:  t.workoutTime,
      exercises:    JSON.parse(JSON.stringify(t.workout)),
      isTrainingDay: t.isTrainingDay,
    },
  }));
}

function newMealItem(): MealItem {
  return { name: "", quantity: "", cooking: "", kcal: 0, protein: 0, ingredient: "", ingredientAmount: 0, ingredientUnit: "" };
}

function newExercise(): Exercise {
  return { id: String(Date.now()), name: "", nameVi: "", sets: "", description: "", muscleGroup: "", equipment: "" };
}

// ─── Build override from edit state ──────────────────────────────────────────

function buildOverride(weekIndex: number, editDays: EditDayState[]): FitnessWeekOverride {
  const mealOverrides: Record<string, Partial<DayMeal>> = {};
  const workoutOverrides: Record<string, Partial<DayWorkoutPlan>> = {};

  editDays.forEach((day, i) => {
    const def = getDayTemplate(i);
    const key = String(i);

    const defMealNorm = {
      breakfast:   def.meal.breakfast,
      lunch:       def.meal.lunch,
      dinner:      def.meal.dinner,
      snack1930:   def.meal.snack1930   ?? [],
      postWorkout: def.meal.postWorkout ?? [],
    };
    const editMealNorm = {
      breakfast:   day.meal.breakfast,
      lunch:       day.meal.lunch,
      dinner:      day.meal.dinner,
      snack1930:   day.meal.snack1930,
      postWorkout: day.meal.postWorkout,
    };
    if (JSON.stringify(editMealNorm) !== JSON.stringify(defMealNorm)) {
      mealOverrides[key] = {
        breakfast:   day.meal.breakfast,
        lunch:       day.meal.lunch,
        dinner:      day.meal.dinner,
        snack1930:   day.meal.snack1930.length   > 0 ? day.meal.snack1930   : undefined,
        postWorkout: day.meal.postWorkout.length > 0 ? day.meal.postWorkout : undefined,
      };
    }

    const defWorkout = { trainingType: def.trainingType, workoutTime: def.workoutTime, exercises: def.workout };
    const editWorkout = { trainingType: day.workout.trainingType, workoutTime: day.workout.workoutTime, exercises: day.workout.exercises };
    if (JSON.stringify(editWorkout) !== JSON.stringify(defWorkout)) {
      workoutOverrides[key] = editWorkout;
    }
  });

  return {
    weekNumber: weekIndex,
    ...(Object.keys(mealOverrides).length   > 0 && { mealOverrides }),
    ...(Object.keys(workoutOverrides).length > 0 && { workoutOverrides }),
  };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function FieldInput({
  label, value, onChange, type = "text", placeholder = "",
}: {
  label: string; value: string | number; onChange: (v: string) => void;
  type?: string; placeholder?: string;
}) {
  return (
    <div className="flex-1 min-w-0">
      <p className="text-xs text-slate-500 mb-0.5">{label}</p>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg bg-slate-700/60 border border-slate-600/40 px-2 py-1.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50"
      />
    </div>
  );
}

function MealItemRow({
  item, onChange, onRemove,
}: {
  item: MealItem;
  onChange: (updated: MealItem) => void;
  onRemove: () => void;
}) {
  return (
    <div className="rounded-lg bg-slate-700/30 border border-slate-600/20 p-2 space-y-2">
      <div className="flex gap-2">
        <FieldInput label="Tên món" value={item.name} placeholder="Ví dụ: 2 trứng luộc"
          onChange={(v) => onChange({ ...item, name: v })} />
        <FieldInput label="Lượng" value={item.quantity} placeholder="150g"
          onChange={(v) => onChange({ ...item, quantity: v })} />
        <button onClick={onRemove}
          className="self-end shrink-0 w-7 h-7 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 flex items-center justify-center text-sm">
          ✕
        </button>
      </div>
      <div className="flex gap-2">
        <FieldInput label="Kcal" type="number" value={item.kcal}
          onChange={(v) => onChange({ ...item, kcal: Number(v) })} />
        <FieldInput label="Protein (g)" type="number" value={item.protein}
          onChange={(v) => onChange({ ...item, protein: Number(v) })} />
      </div>
    </div>
  );
}

type MealSection = "breakfast" | "lunch" | "dinner" | "snack1930" | "postWorkout";

const MEAL_SECTIONS: { key: MealSection; label: string; icon: string; trainingOnly?: boolean }[] = [
  { key: "breakfast",   label: "Sáng",       icon: "🌅" },
  { key: "lunch",       label: "Trưa",       icon: "☀️" },
  { key: "dinner",      label: "Tối",        icon: "🌙" },
  { key: "snack1930",   label: "Snack 19:30", icon: "⚡", trainingOnly: true },
  { key: "postWorkout", label: "Sau tập",    icon: "💪", trainingOnly: true },
];

function MealEditor({
  meal, isTrainingDay, onChange,
}: {
  meal: EditMeal;
  isTrainingDay: boolean;
  onChange: (meal: EditMeal) => void;
}) {
  const updateSection = (key: MealSection, items: MealItem[]) =>
    onChange({ ...meal, [key]: items });

  const sections = MEAL_SECTIONS.filter((s) => !s.trainingOnly || isTrainingDay);

  return (
    <div className="space-y-4">
      {sections.map(({ key, label, icon }) => {
        const items: MealItem[] = meal[key] as MealItem[];
        return (
          <div key={key}>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                {icon} {label}
              </p>
              <button
                onClick={() => updateSection(key, [...items, newMealItem()])}
                className="text-xs text-emerald-400 hover:text-emerald-300 border border-emerald-500/30 rounded-lg px-2 py-0.5 transition-colors"
              >
                + Thêm món
              </button>
            </div>
            <div className="space-y-2">
              {items.length === 0 && (
                <p className="text-xs text-slate-600 italic pl-1">Chưa có món nào</p>
              )}
              {items.map((item, idx) => (
                <MealItemRow
                  key={idx}
                  item={item}
                  onChange={(updated) => {
                    const next = [...items];
                    next[idx] = updated;
                    updateSection(key, next);
                  }}
                  onRemove={() => updateSection(key, items.filter((_, j) => j !== idx))}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ExerciseRow({
  ex, onChange, onRemove,
}: {
  ex: Exercise; onChange: (e: Exercise) => void; onRemove: () => void;
}) {
  return (
    <div className="rounded-lg bg-slate-700/30 border border-slate-600/20 p-2 space-y-2">
      <div className="flex gap-2">
        <FieldInput label="Tên (EN)" value={ex.name} placeholder="Push-up"
          onChange={(v) => onChange({ ...ex, name: v })} />
        <FieldInput label="Tên (VI)" value={ex.nameVi} placeholder="Hít đất"
          onChange={(v) => onChange({ ...ex, nameVi: v })} />
        <button onClick={onRemove}
          className="self-end shrink-0 w-7 h-7 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 flex items-center justify-center text-sm">
          ✕
        </button>
      </div>
      <div className="flex gap-2">
        <FieldInput label="Sets×Reps" value={ex.sets} placeholder="3×10"
          onChange={(v) => onChange({ ...ex, sets: v })} />
        <FieldInput label="Nhóm cơ" value={ex.muscleGroup} placeholder="Ngực, vai"
          onChange={(v) => onChange({ ...ex, muscleGroup: v })} />
        <FieldInput label="Dụng cụ" value={ex.equipment} placeholder="Tạ tay"
          onChange={(v) => onChange({ ...ex, equipment: v })} />
      </div>
    </div>
  );
}

function WorkoutEditor({
  workout, onChange,
}: {
  workout: EditWorkout; onChange: (w: EditWorkout) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <FieldInput label="Tên buổi tập" value={workout.trainingType} placeholder="Ngực + Vai"
          onChange={(v) => onChange({ ...workout, trainingType: v })} />
        <div style={{ maxWidth: 90 }}>
          <FieldInput label="Giờ tập" value={workout.workoutTime} placeholder="20:00"
            onChange={(v) => onChange({ ...workout, workoutTime: v })} />
        </div>
      </div>

      {/* Toggle training day */}
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => onChange({ ...workout, isTrainingDay: !workout.isTrainingDay })}
      >
        <span className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${workout.isTrainingDay ? "bg-violet-500" : "bg-slate-600"}`}>
          <span className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${workout.isTrainingDay ? "translate-x-6" : "translate-x-1"}`} />
        </span>
        <span className="text-sm text-slate-300">Ngày tập</span>
      </div>

      {workout.isTrainingDay && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              🏋️ Danh sách bài tập
            </p>
            <button
              onClick={() => onChange({ ...workout, exercises: [...workout.exercises, newExercise()] })}
              className="text-xs text-violet-400 hover:text-violet-300 border border-violet-500/30 rounded-lg px-2 py-0.5 transition-colors"
            >
              + Thêm bài
            </button>
          </div>
          <div className="space-y-2">
            {workout.exercises.length === 0 && (
              <p className="text-xs text-slate-600 italic pl-1">Chưa có bài tập nào</p>
            )}
            {workout.exercises.map((ex, idx) => (
              <ExerciseRow
                key={ex.id || idx}
                ex={ex}
                onChange={(updated) => {
                  const next = [...workout.exercises];
                  next[idx] = updated;
                  onChange({ ...workout, exercises: next });
                }}
                onRemove={() =>
                  onChange({ ...workout, exercises: workout.exercises.filter((_, j) => j !== idx) })
                }
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main modal ───────────────────────────────────────────────────────────────

interface Props {
  weekIndex: number;
  finalWeekPlan: DayTemplate[];
  onSave: (override: FitnessWeekOverride) => void;
  onReset: () => void;
  onClose: () => void;
}

export default function EditWeekPlanModal({
  weekIndex, finalWeekPlan, onSave, onReset, onClose,
}: Props) {
  const [editDays, setEditDays] = useState<EditDayState[]>(() =>
    cloneWeekState(finalWeekPlan)
  );
  const [activeDay, setActiveDay] = useState(0);
  const [activeSection, setActiveSection] = useState<"meal" | "workout">("meal");

  const updateDay = useCallback(
    (dayIdx: number, patch: Partial<EditDayState>) =>
      setEditDays((prev) => {
        const next = [...prev];
        next[dayIdx] = { ...next[dayIdx], ...patch };
        return next;
      }),
    []
  );

  const handleSave = () => onSave(buildOverride(weekIndex, editDays));

  const day = editDays[activeDay];

  return (
    /* Overlay */
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Panel */}
      <div
        className="relative w-full sm:max-w-lg bg-slate-900 border border-slate-700/60 rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col"
        style={{ maxHeight: "90dvh" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700/40 shrink-0">
          <div>
            <p className="font-bold text-white">Chỉnh lịch Tuần {weekIndex + 1}</p>
            <p className="text-xs text-slate-400 mt-0.5">Thay đổi chỉ ảnh hưởng tuần này</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-700/50 transition-colors text-lg">
            ✕
          </button>
        </div>

        {/* Day tabs */}
        <div className="flex gap-1 px-3 pt-3 pb-2 shrink-0 overflow-x-auto">
          {DAY_META.map((meta, i) => (
            <button
              key={i}
              onClick={() => setActiveDay(i)}
              className={`shrink-0 flex flex-col items-center px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeDay === i
                  ? "bg-emerald-500 text-white"
                  : "bg-slate-700/50 text-slate-400 hover:text-slate-200"
              }`}
            >
              {meta.dayCode}
            </button>
          ))}
        </div>

        {/* Section tabs */}
        <div className="flex gap-1 px-3 pb-2 shrink-0">
          <button
            onClick={() => setActiveSection("meal")}
            className={`flex-1 rounded-xl py-1.5 text-xs font-medium transition-all ${
              activeSection === "meal" ? "bg-amber-500/20 text-amber-300 border border-amber-500/30" : "text-slate-500 hover:text-slate-300"
            }`}
          >
            🍽️ Bữa ăn
          </button>
          <button
            onClick={() => setActiveSection("workout")}
            className={`flex-1 rounded-xl py-1.5 text-xs font-medium transition-all ${
              activeSection === "workout" ? "bg-violet-500/20 text-violet-300 border border-violet-500/30" : "text-slate-500 hover:text-slate-300"
            }`}
          >
            🏋️ Lịch tập
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-4 pb-2">
          {activeSection === "meal" ? (
            <MealEditor
              meal={day.meal}
              isTrainingDay={day.workout.isTrainingDay}
              onChange={(meal) => updateDay(activeDay, { meal })}
            />
          ) : (
            <WorkoutEditor
              workout={day.workout}
              onChange={(workout) => updateDay(activeDay, { workout })}
            />
          )}
        </div>

        {/* Footer */}
        <div className="flex gap-2 px-4 py-4 border-t border-slate-700/40 shrink-0">
          <button
            onClick={() => { onReset(); onClose(); }}
            className="rounded-xl border border-red-500/30 px-3 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/10 transition-colors"
          >
            Reset về mặc định
          </button>
          <button
            onClick={onClose}
            className="flex-1 rounded-xl border border-slate-600/40 py-2 text-sm font-semibold text-slate-400 hover:text-slate-200 transition-colors"
          >
            Hủy
          </button>
          <button
            onClick={handleSave}
            className="flex-1 rounded-xl bg-emerald-500 py-2 text-sm font-bold text-white hover:bg-emerald-400 transition-colors shadow-md shadow-emerald-500/20"
          >
            Lưu tuần
          </button>
        </div>
      </div>
    </div>
  );
}
