import { DayMeal, MealItem } from "@/constants/fitnessPlan";
import { WeekMeta } from "@/utils/phase";

// ─── Meal item helpers ─────────────────────────────────────────────────────────

function egg(qty: number): MealItem {
  return { name: `${qty} trứng luộc`, quantity: `${qty} quả`, cooking: "Luộc chín, bóc vỏ ăn ngay", kcal: qty * 70, protein: qty * 6, ingredient: "Trứng gà", ingredientAmount: qty, ingredientUnit: "quả" };
}
function chicken(g: number, method: string): MealItem {
  return { name: `${g}g ức gà`, quantity: `${g}g`, cooking: method, kcal: Math.round((g / 100) * 110), protein: Math.round((g / 100) * 23), ingredient: "Ức gà", ingredientAmount: g, ingredientUnit: "g" };
}
function pork(g: number, method: string): MealItem {
  return { name: `${g}g thịt heo nạc`, quantity: `${g}g`, cooking: method, kcal: Math.round((g / 100) * 147), protein: Math.round((g / 100) * 21), ingredient: "Thịt heo nạc", ingredientAmount: g, ingredientUnit: "g" };
}
function beef(g: number, method: string): MealItem {
  return { name: `${g}g thịt bò nạc`, quantity: `${g}g`, cooking: method, kcal: Math.round((g / 100) * 150), protein: Math.round((g / 100) * 21), ingredient: "Thịt bò nạc", ingredientAmount: g, ingredientUnit: "g" };
}
function basa(g: number, method: string): MealItem {
  return { name: `${g}g cá basa`, quantity: `${g}g`, cooking: method, kcal: Math.round((g / 100) * 110), protein: Math.round((g / 100) * 18), ingredient: "Cá basa", ingredientAmount: g, ingredientUnit: "g" };
}
function mackerel(g: number, method: string): MealItem {
  return { name: `${g}g cá thu`, quantity: `${g}g`, cooking: method, kcal: Math.round((g / 100) * 113), protein: Math.round((g / 100) * 17), ingredient: "Cá thu", ingredientAmount: g, ingredientUnit: "g" };
}
function tofu(g: number, method: string): MealItem {
  return { name: `${g}g đậu hũ`, quantity: `${g}g`, cooking: method, kcal: Math.round((g / 100) * 67), protein: Math.round((g / 100) * 7), ingredient: "Đậu hũ", ingredientAmount: g, ingredientUnit: "g" };
}
function rice(g: number): MealItem {
  return { name: `${g}g cơm chín`, quantity: `${g}g`, cooking: "Nấu cơm thường", kcal: Math.round((g / 100) * 130), protein: Math.round((g / 100) * 2.5), ingredient: "Gạo", ingredientAmount: Math.round(g / 2.4), ingredientUnit: "g" };
}
function vegs(g = 300, method = "Luộc hoặc xào nhẹ với tỏi"): MealItem {
  return { name: `Rau xanh ${g}g`, quantity: `${g}g`, cooking: method, kcal: Math.round((g / 100) * 30), protein: Math.round((g / 100) * 1.5), ingredient: "Rau xanh", ingredientAmount: g, ingredientUnit: "g" };
}
function yogurt(): MealItem {
  return { name: "Sữa chua không đường", quantity: "1 hũ ~100g", cooking: "Ăn lạnh trực tiếp", kcal: 80, protein: 8, ingredient: "Sữa chua không đường", ingredientAmount: 1, ingredientUnit: "hũ" };
}
function banana(): MealItem {
  return { name: "Chuối", quantity: "1 quả", cooking: "Ăn trực tiếp", kcal: 90, protein: 1, ingredient: "Chuối", ingredientAmount: 1, ingredientUnit: "quả" };
}
function apple(): MealItem {
  return { name: "Táo", quantity: "1 quả", cooking: "Ăn trực tiếp hoặc cắt lát", kcal: 80, protein: 0, ingredient: "Táo", ingredientAmount: 1, ingredientUnit: "quả" };
}
function oats(): MealItem {
  return { name: "Yến mạch", quantity: "40g", cooking: "Nấu với nước sôi 3 phút, không thêm đường", kcal: 152, protein: 5, ingredient: "Yến mạch", ingredientAmount: 40, ingredientUnit: "g" };
}
function bread(): MealItem {
  return { name: "Bánh mì đen", quantity: "1 lát", cooking: "Nướng nhẹ hoặc ăn nguội", kcal: 80, protein: 3, ingredient: "Bánh mì đen", ingredientAmount: 1, ingredientUnit: "lát" };
}
function salad(g = 300): MealItem {
  return { name: `Salad rau ${g}g`, quantity: `${g}g`, cooking: "Rau sống trộn dầu olive + giấm táo nhẹ", kcal: Math.round((g / 100) * 35), protein: Math.round((g / 100) * 1.5), ingredient: "Rau xanh", ingredientAmount: g, ingredientUnit: "g" };
}

// ─── Theme 0 — Ức gà chủ đạo (Chicken-focused) ──────────────────────────────

const THEME_CHICKEN: DayMeal[] = [
  // T2 — Training (Push)
  {
    breakfast: [egg(2), bread(), banana()],
    lunch: [chicken(150, "Áp chảo tỏi tiêu 3 phút mỗi mặt"), rice(120), vegs()],
    dinner: [basa(100, "Hấp gừng xì dầu 10 phút"), rice(70), vegs(200)],
    snack1930: [yogurt()],
    postWorkout: [egg(1)],
  },
  // T3 — Rest
  {
    breakfast: [yogurt(), oats(), apple()],
    lunch: [pork(150, "Luộc với gừng và muối, thái lát mỏng"), rice(100), vegs()],
    dinner: [tofu(150, "Hấp 8 phút, rưới nước mắm pha loãng + tỏi phi"), vegs(200)],
    snack1930: [banana()],
  },
  // T4 — Training (Pull)
  {
    breakfast: [egg(2), banana()],
    lunch: [mackerel(150, "Áp chảo tiêu hành 4 phút mỗi mặt"), rice(120), vegs()],
    dinner: [chicken(100, "Luộc chín hoặc áp chảo nhẹ, không dầu"), salad()],
    snack1930: [yogurt()],
    postWorkout: [egg(1)],
  },
  // T5 — Rest
  {
    breakfast: [oats(), yogurt()],
    lunch: [chicken(150, "Luộc hoặc áp chảo không dầu, thêm tiêu"), rice(100), vegs()],
    dinner: [basa(150, "Hấp hoặc áp chảo nhạt với gừng tươi"), vegs(200)],
    snack1930: [apple()],
  },
  // T6 — Training (Legs)
  {
    breakfast: [egg(2), bread()],
    lunch: [beef(150, "Ướp tiêu + tỏi, xào lửa lớn 3–4 phút với hành tây"), rice(120), vegs()],
    dinner: [mackerel(100, "Hấp hoặc áp chảo nhẹ với tiêu"), rice(70), vegs(200)],
    snack1930: [banana()],
    postWorkout: [yogurt()],
  },
  // T7 — Training (Full Body)
  {
    breakfast: [yogurt(), oats(), banana()],
    lunch: [chicken(150, "Áp chảo không dầu hoặc luộc với ít muối"), rice(120), vegs()],
    dinner: [tofu(150, "Hấp hoặc chiên không dầu với mắm nhạt"), vegs(200)],
    snack1930: [egg(1)],
    postWorkout: [{ name: "Nước lọc hoặc sữa chua nếu đói", quantity: "—", cooking: "Không bắt buộc", kcal: 0, protein: 0, ingredient: "", ingredientAmount: 0, ingredientUnit: "" }],
  },
  // CN — Rest
  {
    breakfast: [egg(1)],
    lunch: [{ name: "Ăn ngoài tự chọn", quantity: "1 suất", cooking: "Không nước ngọt, ưu tiên cơm/bún/phở có protein", kcal: 600, protein: 30, ingredient: "", ingredientAmount: 0, ingredientUnit: "" }],
    dinner: [{ name: "Rau + đạm nhẹ tự chọn", quantity: "Tuỳ chọn", cooking: "Ưu tiên cá, trứng, đậu hũ; rau luộc hoặc xào nhẹ", kcal: 250, protein: 15, ingredient: "Rau xanh", ingredientAmount: 200, ingredientUnit: "g" }],
  },
];

// ─── Theme 1 — Cá biển chủ đạo (Fish-focused) ────────────────────────────────

const THEME_FISH: DayMeal[] = [
  // T2 — Training (Push)
  {
    breakfast: [egg(2), oats()],
    lunch: [mackerel(150, "Áp chảo tiêu hành lá vàng đều 2 mặt"), rice(120), vegs()],
    dinner: [basa(120, "Hấp sả gừng 12 phút, rưới nước mắm pha loãng"), rice(70), vegs(200)],
    snack1930: [yogurt()],
    postWorkout: [egg(1)],
  },
  // T3 — Rest
  {
    breakfast: [yogurt(), banana(), bread()],
    lunch: [chicken(130, "Luộc ít muối, thái lát mỏng"), rice(100), vegs()],
    dinner: [tofu(150, "Chiên không dầu với xì dầu nhạt, rắc tiêu"), vegs(200)],
    snack1930: [apple()],
  },
  // T4 — Training (Pull)
  {
    breakfast: [oats(), yogurt()],
    lunch: [basa(150, "Áp chảo tỏi nghệ, vàng đều 2 mặt"), rice(120), vegs()],
    dinner: [mackerel(100, "Hấp gừng chanh 10 phút"), rice(70), vegs(200)],
    snack1930: [banana()],
    postWorkout: [yogurt()],
  },
  // T5 — Rest
  {
    breakfast: [egg(2), apple()],
    lunch: [pork(130, "Luộc gừng muối, thái lát"), rice(100), vegs()],
    dinner: [basa(130, "Hấp sả gừng nhẹ"), vegs(200)],
    snack1930: [yogurt()],
  },
  // T6 — Training (Legs)
  {
    breakfast: [egg(2), bread(), banana()],
    lunch: [mackerel(150, "Kho tiêu nhạt với hành tím"), rice(120), vegs()],
    dinner: [chicken(100, "Áp chảo không dầu, thêm tiêu"), salad()],
    snack1930: [egg(1)],
    postWorkout: [yogurt()],
  },
  // T7 — Training (Full Body)
  {
    breakfast: [yogurt(), oats()],
    lunch: [basa(150, "Áp chảo nghệ tỏi vàng giòn"), rice(120), vegs()],
    dinner: [mackerel(120, "Hấp sả chanh 10 phút"), rice(70), vegs(200)],
    snack1930: [banana()],
    postWorkout: [egg(1)],
  },
  // CN — Rest
  {
    breakfast: [egg(1), yogurt()],
    lunch: [{ name: "Ăn ngoài tự chọn", quantity: "1 suất", cooking: "Ưu tiên cá, hải sản hoặc cơm tấm ít mỡ", kcal: 600, protein: 30, ingredient: "", ingredientAmount: 0, ingredientUnit: "" }],
    dinner: [mackerel(100, "Hấp hoặc kho nhạt"), vegs(200)],
  },
];

// ─── Theme 2 — Thịt đỏ & heo (Red meat week) ─────────────────────────────────

const THEME_RED: DayMeal[] = [
  // T2 — Training (Push)
  {
    breakfast: [egg(2), bread(), apple()],
    lunch: [beef(150, "Xào lửa lớn với tỏi tiêu + hành tây, không dầu"), rice(120), vegs()],
    dinner: [chicken(100, "Luộc ít muối, ăn kèm rau luộc"), rice(70), vegs(200)],
    snack1930: [yogurt()],
    postWorkout: [egg(1)],
  },
  // T3 — Rest
  {
    breakfast: [oats(), yogurt(), banana()],
    lunch: [pork(150, "Luộc gừng muối, thái lát, chấm mắm pha"), rice(100), vegs()],
    dinner: [tofu(150, "Hấp mắm nhạt, rưới dầu mè giọt"), vegs(200)],
    snack1930: [apple()],
  },
  // T4 — Training (Pull)
  {
    breakfast: [egg(2), banana()],
    lunch: [beef(130, "Nhúng giấm hoặc xào tiêu xanh"), rice(120), vegs()],
    dinner: [mackerel(120, "Áp chảo tiêu hành"), rice(70), vegs(200)],
    snack1930: [yogurt()],
    postWorkout: [egg(1)],
  },
  // T5 — Rest
  {
    breakfast: [yogurt(), oats()],
    lunch: [pork(150, "Kho tiêu nhạt, ăn kèm dưa leo"), rice(100), vegs()],
    dinner: [basa(130, "Hấp gừng xì dầu nhẹ"), vegs(200)],
    snack1930: [banana()],
  },
  // T6 — Training (Legs)
  {
    breakfast: [egg(2), bread(), banana()],
    lunch: [beef(150, "Bít tết áp chảo — ướp tiêu muối, áp chảo 3 phút mỗi mặt"), rice(120), vegs()],
    dinner: [pork(100, "Luộc ít muối, ăn với rau"), vegs(200)],
    snack1930: [yogurt()],
    postWorkout: [egg(1)],
  },
  // T7 — Training (Full Body)
  {
    breakfast: [oats(), yogurt(), banana()],
    lunch: [pork(150, "Áp chảo tỏi tiêu, vàng đều"), rice(120), vegs()],
    dinner: [tofu(150, "Chiên không dầu với mắm pha loãng"), vegs(200)],
    snack1930: [egg(1)],
    postWorkout: [yogurt()],
  },
  // CN — Rest
  {
    breakfast: [egg(1)],
    lunch: [{ name: "Ăn ngoài tự chọn", quantity: "1 suất", cooking: "Ưu tiên bún bò, phở bò hoặc cơm tấm — không nước ngọt", kcal: 650, protein: 35, ingredient: "", ingredientAmount: 0, ingredientUnit: "" }],
    dinner: [{ name: "Rau + đạm nhẹ", quantity: "Tuỳ chọn", cooking: "Rau luộc, trứng chiên ít dầu hoặc đậu hũ hấp", kcal: 250, protein: 15, ingredient: "Rau xanh", ingredientAmount: 200, ingredientUnit: "g" }],
  },
];

// ─── Theme 3 — Hỗn hợp đa dạng (Variety mix) ─────────────────────────────────

const THEME_MIX: DayMeal[] = [
  // T2 — Training (Push)
  {
    breakfast: [yogurt(), oats(), banana()],
    lunch: [chicken(130, "Áp chảo nghệ tỏi tiêu"), rice(120), vegs()],
    dinner: [beef(100, "Xào hành tiêu lửa lớn"), rice(70), vegs(200)],
    snack1930: [egg(1)],
    postWorkout: [yogurt()],
  },
  // T3 — Rest
  {
    breakfast: [egg(2), apple()],
    lunch: [basa(130, "Hấp gừng"), rice(100), vegs()],
    dinner: [tofu(150, "Hấp mắm nhạt"), vegs(200)],
    snack1930: [banana()],
  },
  // T4 — Training (Pull)
  {
    breakfast: [egg(2), bread(), banana()],
    lunch: [pork(150, "Luộc gừng muối thái lát"), rice(120), vegs()],
    dinner: [chicken(100, "Áp chảo nhẹ không dầu"), salad()],
    snack1930: [apple()],
    postWorkout: [egg(1)],
  },
  // T5 — Rest
  {
    breakfast: [oats(), yogurt()],
    lunch: [mackerel(130, "Áp chảo tiêu hành"), rice(100), vegs()],
    dinner: [pork(100, "Luộc ít muối"), vegs(200)],
    snack1930: [yogurt()],
  },
  // T6 — Training (Legs)
  {
    breakfast: [egg(2), banana()],
    lunch: [beef(130, "Xào tiêu xanh hành tây"), rice(120), vegs()],
    dinner: [basa(120, "Hấp sả gừng"), rice(70), vegs(200)],
    snack1930: [yogurt()],
    postWorkout: [egg(1)],
  },
  // T7 — Training (Full Body)
  {
    breakfast: [oats(), banana(), yogurt()],
    lunch: [mackerel(150, "Kho tiêu nhạt"), rice(120), vegs()],
    dinner: [chicken(100, "Luộc ít muối ăn kèm rau"), vegs(200)],
    snack1930: [banana()],
    postWorkout: [yogurt()],
  },
  // CN — Rest
  {
    breakfast: [egg(1), yogurt()],
    lunch: [{ name: "Ăn ngoài tự chọn", quantity: "1 suất", cooking: "Linh hoạt, tránh đồ chiên ngập dầu và nước ngọt", kcal: 600, protein: 30, ingredient: "", ingredientAmount: 0, ingredientUnit: "" }],
    dinner: [tofu(150, "Hấp hoặc chiên không dầu"), vegs(200)],
  },
];

export const MEAL_THEMES: DayMeal[][] = [
  THEME_CHICKEN,
  THEME_FISH,
  THEME_RED,
  THEME_MIX,
];

export function getMealForDay(dayIndex: number, meta: WeekMeta): DayMeal {
  const themeIndex = (meta.weekNumber - 1) % 4;
  return MEAL_THEMES[themeIndex][dayIndex];
}
