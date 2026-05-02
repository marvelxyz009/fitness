"use client";

import { MealItem } from "@/constants/fitnessPlan";

interface SectionProps {
  title: string;
  icon: string;
  items: MealItem[];
  accent?: string;
}

function MealSection({ title, icon, items, accent = "text-slate-300" }: SectionProps) {
  if (!items || items.length === 0) return null;
  return (
    <div className="mb-3 last:mb-0">
      <p className={`text-xs font-semibold uppercase tracking-widest mb-1.5 ${accent}`}>
        {icon} {title}
      </p>
      <div className="space-y-1.5">
        {items.map((item, i) => (
          <div
            key={i}
            className="rounded-lg bg-slate-700/40 border border-slate-600/20 p-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white font-medium leading-snug">{item.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">{item.quantity}</p>
                {item.cooking && item.cooking !== "—" && (
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.cooking}</p>
                )}
              </div>
              {item.kcal > 0 && (
                <div className="text-right shrink-0">
                  <p className="text-xs font-semibold text-amber-400">{item.kcal} kcal</p>
                  {item.protein > 0 && (
                    <p className="text-xs text-blue-400">{item.protein}g P</p>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface MealCardProps {
  breakfast: MealItem[];
  lunch: MealItem[];
  dinner: MealItem[];
  snack1930?: MealItem[];
  postWorkout?: MealItem[];
  isTrainingDay: boolean;
}

export default function MealCard({
  breakfast,
  lunch,
  dinner,
  snack1930,
  postWorkout,
  isTrainingDay,
}: MealCardProps) {
  const totalKcal =
    [...breakfast, ...lunch, ...dinner, ...(snack1930 ?? []), ...(postWorkout ?? [])].reduce(
      (s, i) => s + i.kcal,
      0
    );
  const totalProtein =
    [...breakfast, ...lunch, ...dinner, ...(snack1930 ?? []), ...(postWorkout ?? [])].reduce(
      (s, i) => s + i.protein,
      0
    );

  return (
    <div className="rounded-xl bg-slate-800/50 border border-slate-700/30 p-3">
      {/* Macro summary */}
      <div className="flex gap-3 mb-3 text-center">
        <div className="flex-1 rounded-lg bg-amber-500/10 border border-amber-500/20 py-1.5">
          <p className="text-xs text-amber-400 font-semibold">{totalKcal} kcal</p>
          <p className="text-xs text-slate-500">hôm nay</p>
        </div>
        <div className="flex-1 rounded-lg bg-blue-500/10 border border-blue-500/20 py-1.5">
          <p className="text-xs text-blue-400 font-semibold">{totalProtein}g</p>
          <p className="text-xs text-slate-500">protein</p>
        </div>
      </div>

      <MealSection title="Sáng" icon="🌅" items={breakfast} accent="text-amber-400" />
      <MealSection title="Trưa" icon="☀️" items={lunch} accent="text-orange-400" />
      <MealSection title="Tối" icon="🌙" items={dinner} accent="text-indigo-400" />

      {isTrainingDay && snack1930 && snack1930.length > 0 && (
        <MealSection title="Snack 19:30" icon="⚡" items={snack1930} accent="text-emerald-400" />
      )}
      {!isTrainingDay && snack1930 && snack1930.length > 0 && (
        <MealSection title="Snack" icon="🍎" items={snack1930} accent="text-green-400" />
      )}
      {postWorkout && postWorkout.length > 0 && (
        <MealSection title="Sau tập" icon="💪" items={postWorkout} accent="text-violet-400" />
      )}
    </div>
  );
}
