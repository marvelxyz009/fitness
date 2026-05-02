"use client";

import { useState, useEffect, useMemo } from "react";
import FitnessHeader from "@/components/fitness/FitnessHeader";
import WeekSelector from "@/components/fitness/WeekSelector";
import TodayPanel from "@/components/fitness/TodayPanel";
import DailyPlanCard from "@/components/fitness/DailyPlanCard";
import ProgressSummary from "@/components/fitness/ProgressSummary";
import ShoppingList from "@/components/fitness/ShoppingList";
import FitnessNotes from "@/components/fitness/FitnessNotes";
import EditWeekPlanModal from "@/components/fitness/EditWeekPlanModal";
import { getCurrentWeekIndex, getWeekDates, getTodayInfo } from "@/utils/date";
import { useWeeklyPlanOverrides } from "@/hooks/useWeeklyPlanOverrides";

type Tab = "week" | "shopping" | "notes";

export default function FitnessPlanPage() {
  const [weekIndex, setWeekIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<Tab>("week");
  const [todayInfo, setTodayInfo] = useState<ReturnType<typeof getTodayInfo> | null>(null);
  const [mounted, setMounted] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const { getFinalWeekPlan, getWeekMeta, saveWeekOverride, resetWeekOverride, hasOverride } =
    useWeeklyPlanOverrides();

  useEffect(() => {
    const info = getTodayInfo();
    setTodayInfo(info);
    setWeekIndex(info.isInRange ? info.weekIndex : getCurrentWeekIndex());
    setMounted(true);
  }, []);

  const weekDates = getWeekDates(weekIndex);

  // Re-computed whenever overrides change or week changes
  const finalWeekPlan = getFinalWeekPlan(weekIndex);
  const weekMeta = getWeekMeta(weekIndex);
  const weekMeals = useMemo(
    () => finalWeekPlan.map((d) => d.meal),
    [finalWeekPlan]
  );

  const showToday =
    mounted && todayInfo?.isInRange && todayInfo.weekIndex === weekIndex;

  const isCustomised = hasOverride(weekIndex);

  const TABS: { id: Tab; label: string; icon: string }[] = [
    { id: "week",     label: "Lịch tuần", icon: "📅" },
    { id: "shopping", label: "Mua sắm",   icon: "🛒" },
    { id: "notes",    label: "Lưu ý",     icon: "📝" },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-2xl mx-auto px-4 py-6 pb-20">
        <FitnessHeader meta={mounted ? weekMeta : undefined} />

        {/* Tab bar */}
        <div className="flex gap-1 rounded-2xl bg-slate-800/60 border border-slate-700/40 p-1 mb-5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2 text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/20"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {activeTab === "week" && (
          <>
            <WeekSelector weekIndex={weekIndex} onChange={setWeekIndex} weekMeta={mounted ? weekMeta : undefined} />

            {/* Edit week plan button */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2">
                {isCustomised && (
                  <span className="rounded-full bg-violet-500/15 border border-violet-500/30 px-2.5 py-0.5 text-xs text-violet-400">
                    Đã chỉnh tuần này
                  </span>
                )}
              </div>
              <button
                onClick={() => setShowEditModal(true)}
                className="flex items-center gap-1.5 rounded-xl bg-slate-700/60 border border-slate-600/40 px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
              >
                ✏️ Chỉnh lịch tuần
              </button>
            </div>

            {/* Today panel */}
            {showToday && todayInfo && (
              <TodayPanel
                template={finalWeekPlan[todayInfo.dayIndex]}
                date={todayInfo.date}
                weekIndex={weekIndex}
              />
            )}

            {/* Progress summary */}
            <ProgressSummary weekIndex={weekIndex} />

            {/* 7-day cards */}
            <div className="space-y-3">
              {weekDates.map((date, i) => (
                <DailyPlanCard
                  key={i}
                  template={finalWeekPlan[i]}
                  date={date}
                />
              ))}
            </div>
          </>
        )}

        {activeTab === "shopping" && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-slate-800/40 border border-slate-700/30 p-4">
              <p className="text-xs text-slate-400 leading-relaxed">
                Nguyên liệu tổng hợp từ kế hoạch ăn của tuần {weekIndex + 1}.
                {isCustomised && " Đang dùng lịch đã chỉnh."}
              </p>
            </div>
            <ShoppingList meals={weekMeals} hasOverride={isCustomised} />
          </div>
        )}

        {activeTab === "notes" && <FitnessNotes />}
      </div>

      {/* Edit modal */}
      {showEditModal && (
        <EditWeekPlanModal
          weekIndex={weekIndex}
          finalWeekPlan={finalWeekPlan}
          onSave={(override) => {
            saveWeekOverride(override);
            setShowEditModal(false);
          }}
          onReset={() => resetWeekOverride(weekIndex)}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </main>
  );
}
