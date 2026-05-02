export const START_DATE = "2026-05-04";
export const TOTAL_WEEKS = 52;

// ─── Types ────────────────────────────────────────────────────────────────────

export interface MealItem {
  name: string;
  quantity: string;
  cooking: string;
  kcal: number;
  protein: number;
  ingredient: string;
  ingredientAmount: number;
  ingredientUnit: string;
}

export interface DayMeal {
  breakfast: MealItem[];
  lunch: MealItem[];
  dinner: MealItem[];
  snack1930?: MealItem[];
  postWorkout?: MealItem[];
}

export interface Exercise {
  id: string;
  name: string;
  nameVi: string;
  sets: string;
  description: string;
  muscleGroup: string;
  equipment: string;
}

export interface DayTemplate {
  dayIndex: number; // 0=Mon … 6=Sun
  dayCode: string;
  dayNameVi: string;
  isTrainingDay: boolean;
  trainingType: string;
  workoutTime: string;
  meal: DayMeal;
  workout: Exercise[];
  isDeload?: boolean;
  phaseNumber?: 1 | 2 | 3 | 4;
}

// ─── Nutrition reference ──────────────────────────────────────────────────────

export const FOOD_NUTRITION_TABLE: Record<
  string,
  { kcal: number; protein: number; per: string }
> = {
  "Trứng gà":               { kcal: 70,  protein: 6,    per: "1 quả" },
  "Bánh mì đen":            { kcal: 80,  protein: 3,    per: "1 lát" },
  "Chuối":                  { kcal: 90,  protein: 1,    per: "1 quả" },
  "Ức gà":                  { kcal: 110, protein: 23,   per: "100g" },
  "Gạo":                    { kcal: 130, protein: 2.5,  per: "100g cơm chín" },
  "Rau xanh":               { kcal: 30,  protein: 1.5,  per: "100g" },
  "Cá basa":                { kcal: 110, protein: 18,   per: "100g" },
  "Sữa chua không đường":   { kcal: 80,  protein: 8,    per: "1 hũ 100g" },
  "Táo":                    { kcal: 80,  protein: 0.4,  per: "1 quả" },
  "Yến mạch":               { kcal: 152, protein: 5,    per: "40g" },
  "Thịt heo nạc":           { kcal: 147, protein: 21,   per: "100g" },
  "Đậu hũ":                 { kcal: 67,  protein: 7,    per: "100g" },
  "Cá thu":                 { kcal: 113, protein: 17,   per: "100g" },
  "Dầu olive":              { kcal: 90,  protein: 0,    per: "10ml" },
  "Thịt bò nạc":            { kcal: 150, protein: 21,   per: "100g" },
};

// ─── Price reference ──────────────────────────────────────────────────────────

export const FOOD_PRICE_TABLE: Record<
  string,
  { unit: string; pricePerUnit: number; standardAmount: number; standardUnit: string }
> = {
  "Trứng gà":             { unit: "quả",  pricePerUnit: 4000,  standardAmount: 1,   standardUnit: "quả" },
  "Bánh mì đen":          { unit: "lát",  pricePerUnit: 5000,  standardAmount: 1,   standardUnit: "lát" },
  "Chuối":                { unit: "quả",  pricePerUnit: 3000,  standardAmount: 1,   standardUnit: "quả" },
  "Ức gà":                { unit: "100g", pricePerUnit: 12000, standardAmount: 100, standardUnit: "g" },
  "Gạo":                  { unit: "100g", pricePerUnit: 3000,  standardAmount: 100, standardUnit: "g" },
  "Rau xanh":             { unit: "100g", pricePerUnit: 6000,  standardAmount: 100, standardUnit: "g" },
  "Cá basa":              { unit: "100g", pricePerUnit: 6000,  standardAmount: 100, standardUnit: "g" },
  "Sữa chua không đường": { unit: "hũ",   pricePerUnit: 10000, standardAmount: 1,   standardUnit: "hũ" },
  "Táo":                  { unit: "quả",  pricePerUnit: 10000, standardAmount: 1,   standardUnit: "quả" },
  "Yến mạch":             { unit: "100g", pricePerUnit: 15000, standardAmount: 100, standardUnit: "g" },
  "Thịt heo nạc":         { unit: "100g", pricePerUnit: 12000, standardAmount: 100, standardUnit: "g" },
  "Đậu hũ":               { unit: "100g", pricePerUnit: 7000,  standardAmount: 100, standardUnit: "g" },
  "Cá thu":               { unit: "100g", pricePerUnit: 8000,  standardAmount: 100, standardUnit: "g" },
  "Dầu olive":            { unit: "10ml", pricePerUnit: 6000,  standardAmount: 10,  standardUnit: "ml" },
  "Thịt bò nạc":          { unit: "100g", pricePerUnit: 25000, standardAmount: 100, standardUnit: "g" },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function egg(qty: number): MealItem {
  return {
    name: `${qty} trứng luộc`,
    quantity: `${qty} quả`,
    cooking: "Luộc chín hoàn toàn, bóc vỏ ăn ngay",
    kcal: qty * 70,
    protein: qty * 6,
    ingredient: "Trứng gà",
    ingredientAmount: qty,
    ingredientUnit: "quả",
  };
}

function chicken(grams: number, method: string): MealItem {
  return {
    name: `${grams}g ức gà`,
    quantity: `${grams}g`,
    cooking: method,
    kcal: Math.round((grams / 100) * 110),
    protein: Math.round((grams / 100) * 23),
    ingredient: "Ức gà",
    ingredientAmount: grams,
    ingredientUnit: "g",
  };
}

function rice(grams: number): MealItem {
  return {
    name: `${grams}g cơm chín`,
    quantity: `${grams}g`,
    cooking: "Nấu cơm thường, ăn kèm",
    kcal: Math.round((grams / 100) * 130),
    protein: Math.round((grams / 100) * 2.5),
    ingredient: "Gạo",
    ingredientAmount: Math.round(grams / 2.4),
    ingredientUnit: "g",
  };
}

function vegs(grams = 300, method = "Luộc hoặc xào nhẹ với tỏi, không dầu"): MealItem {
  return {
    name: `Rau xanh ${grams}g`,
    quantity: `${grams}g`,
    cooking: method,
    kcal: Math.round((grams / 100) * 30),
    protein: Math.round((grams / 100) * 1.5),
    ingredient: "Rau xanh",
    ingredientAmount: grams,
    ingredientUnit: "g",
  };
}

function yogurt(): MealItem {
  return {
    name: "Sữa chua không đường",
    quantity: "1 hũ ~100g",
    cooking: "Ăn lạnh trực tiếp",
    kcal: 80,
    protein: 8,
    ingredient: "Sữa chua không đường",
    ingredientAmount: 1,
    ingredientUnit: "hũ",
  };
}

function banana(): MealItem {
  return {
    name: "Chuối",
    quantity: "1 quả",
    cooking: "Ăn trực tiếp",
    kcal: 90,
    protein: 1,
    ingredient: "Chuối",
    ingredientAmount: 1,
    ingredientUnit: "quả",
  };
}

function apple(): MealItem {
  return {
    name: "Táo",
    quantity: "1 quả",
    cooking: "Ăn trực tiếp hoặc cắt lát",
    kcal: 80,
    protein: 0,
    ingredient: "Táo",
    ingredientAmount: 1,
    ingredientUnit: "quả",
  };
}

function oats(): MealItem {
  return {
    name: "Yến mạch",
    quantity: "40g",
    cooking: "Nấu với nước sôi 3 phút, không thêm đường",
    kcal: 152,
    protein: 5,
    ingredient: "Yến mạch",
    ingredientAmount: 40,
    ingredientUnit: "g",
  };
}

function bread(): MealItem {
  return {
    name: "Bánh mì đen",
    quantity: "1 lát",
    cooking: "Nướng nhẹ hoặc ăn nguội",
    kcal: 80,
    protein: 3,
    ingredient: "Bánh mì đen",
    ingredientAmount: 1,
    ingredientUnit: "lát",
  };
}

// ─── Weekly meal template ─────────────────────────────────────────────────────

export const WEEKLY_MEAL_TEMPLATE: DayMeal[] = [
  // ── T2 – Ngực + Vai ──────────────────────────────────────────────────────
  {
    breakfast: [egg(2), bread(), banana()],
    lunch: [
      chicken(150, "Áp chảo tỏi tiêu: phi tỏi vàng, áp gà 3 phút mỗi mặt, thêm tiêu"),
      rice(120),
      vegs(),
    ],
    dinner: [
      {
        name: "Cá basa hấp gừng xì dầu",
        quantity: "100g",
        cooking: "Hấp 10 phút, rưới nước gừng + xì dầu nhạt lên mặt",
        kcal: 110,
        protein: 18,
        ingredient: "Cá basa",
        ingredientAmount: 100,
        ingredientUnit: "g",
      },
      rice(70),
      vegs(200),
    ],
    snack1930: [yogurt()],
    postWorkout: [egg(1)],
  },

  // ── T3 – Nghỉ ────────────────────────────────────────────────────────────
  {
    breakfast: [yogurt(), oats(), apple()],
    lunch: [
      {
        name: "Thịt heo nạc luộc",
        quantity: "150g",
        cooking: "Luộc với gừng và muối đến khi chín, thái lát mỏng",
        kcal: 221,
        protein: 32,
        ingredient: "Thịt heo nạc",
        ingredientAmount: 150,
        ingredientUnit: "g",
      },
      rice(100),
      vegs(),
    ],
    dinner: [
      {
        name: "Đậu hũ hấp mắm nhạt",
        quantity: "150g",
        cooking: "Hấp 8 phút, rưới nước mắm pha loãng + tỏi phi",
        kcal: 100,
        protein: 11,
        ingredient: "Đậu hũ",
        ingredientAmount: 150,
        ingredientUnit: "g",
      },
      vegs(200),
    ],
    snack1930: [banana()],
  },

  // ── T4 – Lưng + Tay ──────────────────────────────────────────────────────
  {
    breakfast: [egg(2), banana()],
    lunch: [
      {
        name: "Cá thu áp chảo tiêu hành",
        quantity: "150g",
        cooking: "Ướp tiêu + muối 10 phút, áp chảo 4 phút mỗi mặt, thêm hành lá",
        kcal: 170,
        protein: 26,
        ingredient: "Cá thu",
        ingredientAmount: 150,
        ingredientUnit: "g",
      },
      rice(120),
      vegs(),
    ],
    dinner: [
      chicken(100, "Luộc chín hoặc áp chảo nhẹ, không dầu"),
      {
        name: "Salad rau",
        quantity: "300g",
        cooking: "Rau sống trộn với 10ml dầu olive + giấm táo nhẹ",
        kcal: 99,
        protein: 2,
        ingredient: "Rau xanh",
        ingredientAmount: 300,
        ingredientUnit: "g",
      },
      {
        name: "Dầu olive",
        quantity: "10ml",
        cooking: "Trộn vào salad",
        kcal: 90,
        protein: 0,
        ingredient: "Dầu olive",
        ingredientAmount: 10,
        ingredientUnit: "ml",
      },
    ],
    snack1930: [yogurt()],
    postWorkout: [egg(1)],
  },

  // ── T5 – Nghỉ ────────────────────────────────────────────────────────────
  {
    breakfast: [oats(), yogurt()],
    lunch: [
      chicken(150, "Luộc hoặc áp chảo không dầu, thêm tiêu"),
      rice(100),
      vegs(),
    ],
    dinner: [
      {
        name: "Cá basa",
        quantity: "150g",
        cooking: "Hấp hoặc áp chảo nhạt với gừng tươi",
        kcal: 165,
        protein: 27,
        ingredient: "Cá basa",
        ingredientAmount: 150,
        ingredientUnit: "g",
      },
      vegs(200),
    ],
    snack1930: [apple()],
  },

  // ── T6 – Chân + Core ─────────────────────────────────────────────────────
  {
    breakfast: [egg(2), bread()],
    lunch: [
      {
        name: "Thịt bò nạc xào hành tiêu",
        quantity: "150g",
        cooking: "Ướp tiêu + tỏi, xào lửa lớn 3-4 phút với hành tây",
        kcal: 225,
        protein: 32,
        ingredient: "Thịt bò nạc",
        ingredientAmount: 150,
        ingredientUnit: "g",
      },
      rice(120),
      vegs(),
    ],
    dinner: [
      {
        name: "Cá thu",
        quantity: "100g",
        cooking: "Hấp hoặc áp chảo nhẹ với tiêu",
        kcal: 113,
        protein: 17,
        ingredient: "Cá thu",
        ingredientAmount: 100,
        ingredientUnit: "g",
      },
      rice(70),
      vegs(200),
    ],
    snack1930: [banana()],
    postWorkout: [yogurt()],
  },

  // ── T7 – Full Body ────────────────────────────────────────────────────────
  {
    breakfast: [yogurt(), oats(), banana()],
    lunch: [
      chicken(150, "Áp chảo không dầu hoặc luộc với ít muối"),
      rice(120),
      vegs(),
    ],
    dinner: [
      {
        name: "Đậu hũ",
        quantity: "150g",
        cooking: "Hấp hoặc chiên không dầu với mắm nhạt",
        kcal: 100,
        protein: 11,
        ingredient: "Đậu hũ",
        ingredientAmount: 150,
        ingredientUnit: "g",
      },
      vegs(200),
    ],
    snack1930: [egg(1)],
    postWorkout: [
      {
        name: "Tuỳ chọn: nước lọc hoặc sữa chua nếu đói",
        quantity: "—",
        cooking: "Không bắt buộc",
        kcal: 0,
        protein: 0,
        ingredient: "",
        ingredientAmount: 0,
        ingredientUnit: "",
      },
    ],
  },

  // ── CN – Nghỉ ─────────────────────────────────────────────────────────────
  {
    breakfast: [
      {
        name: "Trứng hoặc sữa chua",
        quantity: "Tuỳ chọn",
        cooking: "Linh hoạt theo sở thích buổi sáng",
        kcal: 75,
        protein: 7,
        ingredient: "Trứng gà",
        ingredientAmount: 1,
        ingredientUnit: "quả",
      },
    ],
    lunch: [
      {
        name: "Ăn ngoài tự chọn",
        quantity: "1 suất",
        cooking: "Không nước ngọt, ưu tiên cơm/bún/phở có protein",
        kcal: 600,
        protein: 30,
        ingredient: "",
        ingredientAmount: 0,
        ingredientUnit: "",
      },
    ],
    dinner: [
      {
        name: "Rau + đạm nhẹ",
        quantity: "Tuỳ chọn",
        cooking: "Ưu tiên cá, trứng, đậu hũ; rau luộc hoặc xào nhẹ",
        kcal: 250,
        protein: 15,
        ingredient: "Rau xanh",
        ingredientAmount: 200,
        ingredientUnit: "g",
      },
    ],
  },
];

// ─── Weekly workout template ──────────────────────────────────────────────────

export const WEEKLY_WORKOUT_TEMPLATE: Exercise[][] = [
  // T2 – Ngực + Vai
  [
    {
      id: "pushup",
      name: "Push-up",
      nameVi: "Hít đất lưng thẳng",
      sets: "3 × tối đa",
      description: "Lưng thẳng, tay rộng hơn vai, hạ ngực xuống chậm (2 giây) rồi đẩy lên dứt khoát",
      muscleGroup: "Ngực, tay sau",
      equipment: "Không dụng cụ",
    },
    {
      id: "db-press",
      name: "DB Floor Press",
      nameVi: "Nằm sàn đẩy tạ lên",
      sets: "4 × 10",
      description: "Nằm sàn, tạ ngang ngực, đẩy thẳng lên rồi hạ chậm 3 giây, giữ khuỷu 45°",
      muscleGroup: "Ngực",
      equipment: "Tạ tay",
    },
    {
      id: "shoulder-press",
      name: "Shoulder Press",
      nameVi: "Đẩy tạ qua đầu",
      sets: "3 × 10",
      description: "Tạ ngang tai, siết bụng, đẩy thẳng lên trên đầu, không ngả lưng",
      muscleGroup: "Vai trước và giữa",
      equipment: "Tạ tay",
    },
    {
      id: "lateral-raise",
      name: "Lateral Raise",
      nameVi: "Nâng tạ ngang vai",
      sets: "3 × 12",
      description: "Tay hơi cong, nâng tạ ngang vai, hạ chậm 3 giây, không nhún vai khi nâng",
      muscleGroup: "Vai giữa",
      equipment: "Tạ tay",
    },
    {
      id: "dips",
      name: "Bench Dips",
      nameVi: "Chống ghế hạ người",
      sets: "3 × 10",
      description: "Tay đặt sau ghế, hạ người vừa phải (không quá 90°), khuỷu tay hướng ra sau rồi đẩy lên",
      muscleGroup: "Tay sau, ngực dưới",
      equipment: "Ghế/bề mặt cứng",
    },
  ],

  // T3 – Nghỉ
  [],

  // T4 – Lưng + Tay
  [
    {
      id: "band-row",
      name: "Band Seated Row",
      nameVi: "Kéo dây về bụng",
      sets: "4 × 12",
      description: "Cố định dây ở cửa hoặc cột, ngồi thẳng, kéo về bụng, siết lưng 1 giây rồi thả chậm",
      muscleGroup: "Lưng giữa, lưng rộng",
      equipment: "Dây kháng lực",
    },
    {
      id: "db-row",
      name: "DB Single-Arm Row",
      nameVi: "Kéo tạ sát hông",
      sets: "3 × 10 mỗi bên",
      description: "Một tay chống lên ghế, kéo tạ sát hông, giữ lưng thẳng song song sàn, không giật vai",
      muscleGroup: "Lưng rộng, lưng trên",
      equipment: "Tạ tay",
    },
    {
      id: "bicep-curl",
      name: "Bicep Curl",
      nameVi: "Gập tay với tạ",
      sets: "3 × 10",
      description: "Giữ khuỷu tay cố định sát hông, gập tạ lên chậm, siết đỉnh 1 giây, hạ chậm không buông",
      muscleGroup: "Tay trước (bicep)",
      equipment: "Tạ tay",
    },
    {
      id: "face-pull",
      name: "Face Pull",
      nameVi: "Kéo dây về mặt",
      sets: "3 × 12",
      description: "Kéo dây về ngang mặt, mở khuỷu tay ra hai bên, siết vai sau và lưng trên, hạ chậm",
      muscleGroup: "Vai sau, lưng trên",
      equipment: "Dây kháng lực",
    },
    {
      id: "superman",
      name: "Superman Hold",
      nameVi: "Nằm sấp nâng tay chân",
      sets: "3 × 30 giây",
      description: "Nằm sấp, đồng thời nâng tay và chân khỏi sàn, giữ lưng dưới siết nhẹ, thở đều",
      muscleGroup: "Lưng dưới (erector spinae)",
      equipment: "Không dụng cụ",
    },
  ],

  // T5 – Nghỉ
  [],

  // T6 – Chân + Core
  [
    {
      id: "squat",
      name: "Bodyweight Squat",
      nameVi: "Ngồi xuống đứng lên",
      sets: "4 × 12",
      description: "Chân rộng bằng vai, lưng thẳng, hạ hông xuống đến đùi song song sàn, đứng lên dứt khoát",
      muscleGroup: "Đùi trước, mông",
      equipment: "Tạ tay tuỳ chọn",
    },
    {
      id: "lunges",
      name: "Forward Lunges",
      nameVi: "Bước tới hạ gối",
      sets: "3 × 10 mỗi chân",
      description: "Bước một chân lên, hạ gối sau gần sàn, lưng thẳng, đẩy người về vị trí đầu bằng gót chân trước",
      muscleGroup: "Đùi, mông",
      equipment: "Tạ tay tuỳ chọn",
    },
    {
      id: "rdl",
      name: "Romanian Deadlift",
      nameVi: "Gập hông với tạ",
      sets: "3 × 10",
      description: "Cầm tạ trước đùi, đẩy hông ra sau, lưng thẳng, hạ tạ theo chân đến cảm giác căng đùi sau, đứng lên siết mông",
      muscleGroup: "Đùi sau, mông, lưng dưới",
      equipment: "Tạ tay",
    },
    {
      id: "plank",
      name: "Forearm Plank",
      nameVi: "Chống khuỷu giữ thân",
      sets: "3 × 45 giây",
      description: "Chống khuỷu tay, siết bụng + mông + đùi, giữ thân thẳng từ đầu đến gót, thở đều không nín",
      muscleGroup: "Core toàn phần",
      equipment: "Không dụng cụ",
    },
    {
      id: "leg-raise",
      name: "Lying Leg Raise",
      nameVi: "Nằm ngửa nâng chân",
      sets: "3 × 12",
      description: "Nằm ngửa, tay đặt dưới hông, nâng chân lên 90° chậm, hạ có kiểm soát không chạm sàn",
      muscleGroup: "Bụng dưới",
      equipment: "Không dụng cụ",
    },
  ],

  // T7 – Full Body
  [
    {
      id: "burpee",
      name: "Burpee",
      nameVi: "Nhảy xuống chống đẩy rồi bật lên",
      sets: "3 vòng × 10",
      description: "Từ đứng, chống tay xuống, bật chân ra sau, chống đẩy 1 cái, bật chân vào rồi bật đứng lên, vỗ tay trên đầu",
      muscleGroup: "Toàn thân + tim mạch",
      equipment: "Không dụng cụ",
    },
    {
      id: "jump-squat",
      name: "Jump Squat",
      nameVi: "Squat rồi nhảy",
      sets: "3 vòng × 10",
      description: "Squat xuống đến đùi song song sàn rồi bật nhảy cao, tiếp đất mềm bằng mũi chân, gối không đổ vào trong",
      muscleGroup: "Chân, mông, tim mạch",
      equipment: "Không dụng cụ",
    },
    {
      id: "mountain-climber",
      name: "Mountain Climber",
      nameVi: "Chạy tại chỗ tư thế plank",
      sets: "3 vòng × 30 giây",
      description: "Tư thế plank cao chống tay thẳng, kéo gối luân phiên về ngực nhanh, giữ hông không nảy, thở đều",
      muscleGroup: "Core, tim mạch",
      equipment: "Không dụng cụ",
    },
    {
      id: "pushup-fb",
      name: "Push-up",
      nameVi: "Hít đất",
      sets: "3 vòng × 10",
      description: "Lưng thẳng, hạ ngực xuống chậm 2 giây chạm gần sàn, đẩy lên dứt khoát",
      muscleGroup: "Ngực, tay sau",
      equipment: "Không dụng cụ",
    },
  ],

  // CN – Nghỉ
  [],
];

// ─── Day metadata ─────────────────────────────────────────────────────────────

export const DAY_META: Pick<DayTemplate, "dayCode" | "dayNameVi" | "isTrainingDay" | "trainingType">[] = [
  { dayCode: "T2", dayNameVi: "Thứ Hai",  isTrainingDay: true,  trainingType: "Ngực + Vai" },
  { dayCode: "T3", dayNameVi: "Thứ Ba",   isTrainingDay: false, trainingType: "Nghỉ / Đi bộ" },
  { dayCode: "T4", dayNameVi: "Thứ Tư",   isTrainingDay: true,  trainingType: "Lưng + Tay" },
  { dayCode: "T5", dayNameVi: "Thứ Năm",  isTrainingDay: false, trainingType: "Nghỉ / Đi bộ" },
  { dayCode: "T6", dayNameVi: "Thứ Sáu",  isTrainingDay: true,  trainingType: "Chân + Core" },
  { dayCode: "T7", dayNameVi: "Thứ Bảy",  isTrainingDay: true,  trainingType: "Full Body" },
  { dayCode: "CN", dayNameVi: "Chủ Nhật", isTrainingDay: false, trainingType: "Nghỉ hoàn toàn" },
];

export function getDayTemplate(dayIndex: number): DayTemplate {
  return {
    dayIndex,
    ...DAY_META[dayIndex],
    workoutTime: "20:00",
    meal: WEEKLY_MEAL_TEMPLATE[dayIndex],
    workout: WEEKLY_WORKOUT_TEMPLATE[dayIndex],
  };
}

// ─── Override types ───────────────────────────────────────────────────────────

export interface DayWorkoutPlan {
  trainingType: string;
  workoutTime: string;
  exercises: Exercise[];
}

export interface FitnessWeekOverride {
  weekNumber: number;
  mealOverrides?: Record<string, Partial<DayMeal>>;
  workoutOverrides?: Record<string, Partial<DayWorkoutPlan>>;
}

export type FitnessWeekOverridesMap = Record<number, FitnessWeekOverride>;
