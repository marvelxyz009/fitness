"use client";

import { useMemo } from "react";
import { DayMeal } from "@/constants/fitnessPlan";
import {
  generateWeeklyShoppingList,
  getWeeklyShoppingTotal,
  formatVND,
  formatAmount,
} from "@/utils/shopping";

interface Props {
  meals: DayMeal[];
  hasOverride?: boolean;
}

export default function ShoppingList({ meals, hasOverride }: Props) {
  const items = useMemo(() => generateWeeklyShoppingList(meals), [meals]);
  const total = getWeeklyShoppingTotal(items);

  return (
    <div className="rounded-2xl bg-slate-800/60 border border-slate-700/40 p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-white">Danh sách mua sắm</p>
            {hasOverride && (
              <span className="rounded-full bg-violet-500/15 border border-violet-500/30 px-2 py-0.5 text-xs text-violet-400">
                Đã chỉnh
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 mt-0.5">Nguyên liệu cho 1 tuần</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500">Tổng ước tính</p>
          <p className="text-sm font-bold text-emerald-400">{formatVND(total)}</p>
        </div>
      </div>

      <div className="space-y-1.5">
        {items.map((item) => (
          <div
            key={item.ingredient}
            className="flex items-center justify-between gap-3 rounded-xl bg-slate-700/30 border border-slate-600/20 px-3 py-2.5"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white font-medium">{item.ingredient}</p>
              <p className="text-xs text-slate-400 mt-0.5">
                {formatAmount(item.totalAmount, item.unit)}
              </p>
            </div>
            <p className="text-xs font-semibold text-amber-400 shrink-0">
              {formatVND(item.estimatedPrice)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-3 flex justify-between items-center">
        <p className="text-sm font-semibold text-emerald-300">Tổng tiền / tuần</p>
        <p className="text-base font-bold text-emerald-400">{formatVND(total)}</p>
      </div>

      <p className="mt-3 text-xs text-slate-500 text-center">
        * Giá ước tính, có thể dao động theo khu vực và thời điểm
      </p>
    </div>
  );
}
