import { Exercise } from "@/constants/fitnessPlan";
import { WeekMeta } from "@/utils/phase";

interface PoolExercise {
  id: string;
  name: string;
  nameVi: string;
  baseSets: number;
  baseRepsNum: number | null;   // null → timed or max-rep (no numeric progression)
  baseRepsSuffix: string;       // e.g. "", " mỗi bên", " mỗi chân", " giây"
  progressionType: "reps" | "sets" | "none";
  description: string;
  muscleGroup: string;
  equipment: string;
}

function buildExercise(
  p: PoolExercise,
  progressLevel: number,
  isDeload: boolean
): Exercise {
  let sets = p.baseSets;
  let reps: string;

  if (isDeload) {
    sets = Math.max(2, p.baseSets - 1);
    reps = p.baseRepsNum !== null ? String(p.baseRepsNum) : p.baseRepsSuffix.trim();
  } else if (p.progressionType === "reps" && p.baseRepsNum !== null) {
    const increased = p.baseRepsNum + Math.min(progressLevel, 4);
    reps = String(increased);
  } else if (p.progressionType === "sets") {
    sets = Math.min(p.baseSets + Math.floor(progressLevel / 2), p.baseSets + 2);
    reps = p.baseRepsNum !== null ? String(p.baseRepsNum) : p.baseRepsSuffix.trim();
  } else {
    reps = p.baseRepsNum !== null ? String(p.baseRepsNum) : p.baseRepsSuffix.trim();
  }

  const repPart = p.baseRepsNum !== null
    ? reps + p.baseRepsSuffix
    : p.baseRepsSuffix.trim();

  return {
    id: p.id,
    name: p.name,
    nameVi: p.nameVi,
    sets: `${sets} × ${repPart}`,
    description: p.description,
    muscleGroup: p.muscleGroup,
    equipment: p.equipment,
  };
}

// ─── Push (Ngực + Vai) ────────────────────────────────────────────────────────

const PUSH_A: PoolExercise[] = [
  { id: "pushup",          name: "Push-up",           nameVi: "Hít đất lưng thẳng",       baseSets: 3, baseRepsNum: null, baseRepsSuffix: "tối đa",   progressionType: "sets",  description: "Lưng thẳng, tay rộng hơn vai, hạ ngực xuống chậm 2 giây rồi đẩy lên dứt khoát",                                           muscleGroup: "Ngực, tay sau",     equipment: "Không dụng cụ" },
  { id: "db-floor-press",  name: "DB Floor Press",    nameVi: "Nằm sàn đẩy tạ lên",       baseSets: 4, baseRepsNum: 10,   baseRepsSuffix: "",          progressionType: "reps",  description: "Nằm sàn, tạ ngang ngực, đẩy thẳng lên rồi hạ chậm 3 giây, giữ khuỷu 45°",                                                    muscleGroup: "Ngực",              equipment: "Tạ tay" },
  { id: "shoulder-press",  name: "Shoulder Press",    nameVi: "Đẩy tạ qua đầu",           baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: "",          progressionType: "reps",  description: "Tạ ngang tai, siết bụng, đẩy thẳng lên đầu, không ngả lưng",                                                                   muscleGroup: "Vai trước & giữa",  equipment: "Tạ tay" },
  { id: "lateral-raise",   name: "Lateral Raise",     nameVi: "Nâng tạ ngang vai",         baseSets: 3, baseRepsNum: 12,   baseRepsSuffix: "",          progressionType: "reps",  description: "Tay hơi cong, nâng tạ ngang vai, hạ chậm 3 giây, không nhún vai khi nâng",                                                       muscleGroup: "Vai giữa",          equipment: "Tạ tay" },
  { id: "bench-dips",      name: "Bench Dips",        nameVi: "Chống ghế hạ người",        baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: "",          progressionType: "reps",  description: "Tay đặt sau ghế, hạ người đến gần 90°, khuỷu hướng ra sau, đẩy lên bằng tay sau",                                                muscleGroup: "Tay sau, ngực dưới", equipment: "Ghế/bề mặt cứng" },
];

const PUSH_B: PoolExercise[] = [
  { id: "pike-pushup",     name: "Pike Push-up",      nameVi: "Hít đất mông cao",          baseSets: 3, baseRepsNum: 8,    baseRepsSuffix: "",          progressionType: "reps",  description: "Dựng mông lên cao tạo hình chữ V, hạ đầu xuống giữa hai tay rồi đẩy lên — tập vai trước nhiều hơn",                            muscleGroup: "Vai trước, ngực trên", equipment: "Không dụng cụ" },
  { id: "db-chest-fly",    name: "DB Chest Fly",      nameVi: "Mở tạ nằm sàn",            baseSets: 3, baseRepsNum: 12,   baseRepsSuffix: "",          progressionType: "reps",  description: "Nằm sàn, tay cầm tạ mở rộng ngang vai, căng ngực đến cảm giác mở rồi đóng lại, giữ khuỷu hơi cong",                          muscleGroup: "Ngực, vai trước",   equipment: "Tạ tay" },
  { id: "arnold-press",    name: "Arnold Press",      nameVi: "Đẩy tạ xoay Arnold",       baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: "",          progressionType: "reps",  description: "Bắt đầu tạ ngang mặt lòng bàn tay hướng vào, xoay ra ngoài khi đẩy lên đầu — bao phủ toàn bộ vùng vai",                       muscleGroup: "Vai toàn phần",     equipment: "Tạ tay" },
  { id: "front-raise",     name: "Front Raise",       nameVi: "Nâng tạ ra trước",          baseSets: 3, baseRepsNum: 12,   baseRepsSuffix: "",          progressionType: "reps",  description: "Tay thẳng nâng tạ từ hông lên ngang vai (không cao hơn), hạ chậm, không đung đưa thân",                                        muscleGroup: "Vai trước",         equipment: "Tạ tay" },
  { id: "close-pushup",    name: "Close-grip Push-up",nameVi: "Hít đất tay hẹp",          baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: "",          progressionType: "reps",  description: "Tay đặt hẹp hơn vai, khuỷu tay ép sát hông khi hạ người, tập tay sau nhiều hơn hít đất thông thường",                         muscleGroup: "Tay sau, ngực giữa", equipment: "Không dụng cụ" },
];

const PUSH_C: PoolExercise[] = [
  { id: "decline-pushup",  name: "Decline Push-up",   nameVi: "Hít đất chân cao",          baseSets: 3, baseRepsNum: 8,    baseRepsSuffix: "",          progressionType: "reps",  description: "Đặt chân lên ghế, người nghiêng xuống rồi thực hiện hít đất — tập ngực trên và vai trước nhiều hơn",                           muscleGroup: "Ngực trên, vai trước", equipment: "Ghế/bề mặt cứng" },
  { id: "db-pullover",     name: "DB Pullover",       nameVi: "Kéo tạ qua đầu nằm sàn",   baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: "",          progressionType: "reps",  description: "Nằm sàn, giơ tạ lên thẳng, hạ ra sau đầu cho đến khi căng ngực + lưng rộng rồi kéo về — kiểm soát toàn bộ đường đi",         muscleGroup: "Ngực, lưng rộng",   equipment: "Tạ tay" },
  { id: "upright-row",     name: "Upright Row",       nameVi: "Kéo tạ thẳng lên cằm",     baseSets: 3, baseRepsNum: 12,   baseRepsSuffix: "",          progressionType: "reps",  description: "Cầm tạ trước đùi, kéo lên đến ngang cằm, khuỷu tay mở ra hai bên — siết vai trên và bẫy",                                      muscleGroup: "Vai trên, bẫy",     equipment: "Tạ tay" },
  { id: "rear-delt-fly",   name: "Rear Delt Fly",     nameVi: "Nâng tạ về sau",            baseSets: 3, baseRepsNum: 12,   baseRepsSuffix: "",          progressionType: "reps",  description: "Cúi người 45°, nâng tạ ra hai bên về sau ngang vai, siết vai sau 1 giây, hạ chậm",                                              muscleGroup: "Vai sau",           equipment: "Tạ tay" },
  { id: "diamond-pushup",  name: "Diamond Push-up",   nameVi: "Hít đất hình kim cương",    baseSets: 3, baseRepsNum: 8,    baseRepsSuffix: "",          progressionType: "reps",  description: "Hai tay tạo hình kim cương dưới ngực, hạ người xuống chậm — tập tay sau (tricep) rất hiệu quả",                                 muscleGroup: "Tay sau, ngực trong", equipment: "Không dụng cụ" },
];

// ─── Pull (Lưng + Tay) ────────────────────────────────────────────────────────

const PULL_A: PoolExercise[] = [
  { id: "band-row",        name: "Band Seated Row",   nameVi: "Kéo dây về bụng",          baseSets: 4, baseRepsNum: 12,   baseRepsSuffix: "",          progressionType: "reps",  description: "Cố định dây ở cửa hoặc cột, ngồi thẳng, kéo về bụng, siết lưng 1 giây rồi thả chậm",                                          muscleGroup: "Lưng giữa, lưng rộng", equipment: "Dây kháng lực" },
  { id: "db-row",          name: "DB Single-Arm Row", nameVi: "Kéo tạ sát hông",          baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: " mỗi bên",  progressionType: "reps",  description: "Một tay chống lên ghế, kéo tạ sát hông, giữ lưng thẳng song song sàn, không giật vai",                                        muscleGroup: "Lưng rộng, lưng trên", equipment: "Tạ tay" },
  { id: "bicep-curl",      name: "Bicep Curl",        nameVi: "Gập tay với tạ",           baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: "",          progressionType: "reps",  description: "Giữ khuỷu tay cố định sát hông, gập tạ lên chậm, siết đỉnh 1 giây, hạ chậm không buông",                                     muscleGroup: "Tay trước (bicep)",  equipment: "Tạ tay" },
  { id: "face-pull",       name: "Face Pull",         nameVi: "Kéo dây về mặt",           baseSets: 3, baseRepsNum: 12,   baseRepsSuffix: "",          progressionType: "reps",  description: "Kéo dây về ngang mặt, mở khuỷu tay ra hai bên, siết vai sau và lưng trên, hạ chậm",                                            muscleGroup: "Vai sau, lưng trên", equipment: "Dây kháng lực" },
  { id: "superman",        name: "Superman Hold",     nameVi: "Nằm sấp nâng tay chân",    baseSets: 3, baseRepsNum: null, baseRepsSuffix: "30 giây",   progressionType: "sets",  description: "Nằm sấp, đồng thời nâng tay và chân khỏi sàn, giữ lưng dưới siết nhẹ, thở đều",                                               muscleGroup: "Lưng dưới",         equipment: "Không dụng cụ" },
];

const PULL_B: PoolExercise[] = [
  { id: "inverted-row",    name: "Inverted Row",      nameVi: "Kéo ngực lên bàn thấp",    baseSets: 3, baseRepsNum: 8,    baseRepsSuffix: "",          progressionType: "reps",  description: "Nằm ngửa dưới bàn chắc, cầm mép bàn, kéo ngực lên chạm mép rồi hạ chậm — đây là 'pull-up ngang' cho người mới",              muscleGroup: "Lưng rộng, lưng giữa", equipment: "Bàn chắc chắn" },
  { id: "band-pull-apart", name: "Band Pull-apart",   nameVi: "Giữ dây kéo căng hai bên", baseSets: 3, baseRepsNum: 15,   baseRepsSuffix: "",          progressionType: "reps",  description: "Cầm dây hai đầu ngang vai, kéo thẳng sang hai bên đến hết biên độ, siết vai sau, hạ chậm",                                    muscleGroup: "Vai sau, lưng trên", equipment: "Dây kháng lực" },
  { id: "hammer-curl",     name: "Hammer Curl",       nameVi: "Gập tay tư thế búa",       baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: " mỗi bên",  progressionType: "reps",  description: "Lòng bàn tay hướng vào trong, gập tạ lên giữ thẳng đứng như cầm búa — tập cơ brachialis mạnh hơn curl thông thường",         muscleGroup: "Tay trước, cẳng tay", equipment: "Tạ tay" },
  { id: "reverse-fly",     name: "Reverse Fly",       nameVi: "Mở tạ ra sau khi cúi",     baseSets: 3, baseRepsNum: 12,   baseRepsSuffix: "",          progressionType: "reps",  description: "Cúi người 45°, tay cầm tạ buông tự nhiên, nâng tạ ra hai bên mở rộng vai, giữ lưng thẳng",                                     muscleGroup: "Vai sau",           equipment: "Tạ tay" },
  { id: "good-morning",    name: "Good Morning",      nameVi: "Cúi gập hông không tạ",    baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: "",          progressionType: "reps",  description: "Tay sau đầu (hoặc cầm tạ nhẹ), đẩy hông ra sau và cúi người đến khi căng đùi sau, lưng thẳng, đứng lên siết mông",           muscleGroup: "Đùi sau, mông, lưng dưới", equipment: "Không dụng cụ" },
];

const PULL_C: PoolExercise[] = [
  { id: "db-row-c",        name: "DB Bent-over Row",  nameVi: "Kéo tạ cúi người",         baseSets: 4, baseRepsNum: 10,   baseRepsSuffix: " mỗi bên",  progressionType: "reps",  description: "Cúi người 45°, cầm tạ, kéo về hông siết lưng 1 giây, hạ có kiểm soát — tăng phạm vi hơn single-arm row",                     muscleGroup: "Lưng rộng, lưng giữa", equipment: "Tạ tay" },
  { id: "band-high-row",   name: "Band High Row",     nameVi: "Kéo dây chéo cao",         baseSets: 3, baseRepsNum: 12,   baseRepsSuffix: "",          progressionType: "reps",  description: "Cố định dây cao hơn đầu, kéo chéo xuống về hông, khuỷu tay ép sát người — tập lưng rộng phần trên",                          muscleGroup: "Lưng rộng, lưng dưới", equipment: "Dây kháng lực" },
  { id: "conc-curl",       name: "Concentration Curl",nameVi: "Gập tay tập trung",         baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: " mỗi bên",  progressionType: "reps",  description: "Ngồi, khuỷu tay chống vào đùi trong, gập tạ lên sát ngực, hạ chậm hoàn toàn — cô lập bicep tốt nhất",                        muscleGroup: "Tay trước (bicep)",  equipment: "Tạ tay" },
  { id: "band-face-pull-c",name: "Band Face Pull",    nameVi: "Kéo dây về trán",          baseSets: 3, baseRepsNum: 15,   baseRepsSuffix: "",          progressionType: "reps",  description: "Cầm dây ngang trán, kéo về hai bên tai, siết vai sau và lưng trên 1 giây rồi thả từ từ",                                       muscleGroup: "Vai sau, lưng trên", equipment: "Dây kháng lực" },
  { id: "bird-dog",        name: "Bird Dog",          nameVi: "Chó chim — duỗi chéo",     baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: " mỗi bên",  progressionType: "reps",  description: "Quỳ bốn chân, đồng thời duỗi tay phải và chân trái, giữ 2 giây, đổi bên — stabilize lưng và core",                           muscleGroup: "Lưng dưới, core",   equipment: "Không dụng cụ" },
];

// ─── Legs + Core ──────────────────────────────────────────────────────────────

const LEGS_A: PoolExercise[] = [
  { id: "squat",           name: "Bodyweight Squat",  nameVi: "Ngồi xuống đứng lên",       baseSets: 4, baseRepsNum: 12,   baseRepsSuffix: "",          progressionType: "reps",  description: "Chân rộng bằng vai, lưng thẳng, hạ hông đến đùi song song sàn, đứng lên dứt khoát",                                            muscleGroup: "Đùi trước, mông",   equipment: "Tạ tay tuỳ chọn" },
  { id: "lunges",          name: "Forward Lunges",    nameVi: "Bước tới hạ gối",           baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: " mỗi chân", progressionType: "reps",  description: "Bước một chân lên, hạ gối sau gần sàn, lưng thẳng, đẩy người về vị trí đầu bằng gót chân trước",                              muscleGroup: "Đùi, mông",         equipment: "Tạ tay tuỳ chọn" },
  { id: "rdl",             name: "Romanian Deadlift", nameVi: "Gập hông với tạ",           baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: "",          progressionType: "reps",  description: "Cầm tạ trước đùi, đẩy hông ra sau, lưng thẳng, hạ tạ theo chân đến căng đùi sau rồi đứng lên siết mông",                     muscleGroup: "Đùi sau, mông",     equipment: "Tạ tay" },
  { id: "plank",           name: "Forearm Plank",     nameVi: "Chống khuỷu giữ thân",      baseSets: 3, baseRepsNum: null, baseRepsSuffix: "45 giây",   progressionType: "sets",  description: "Chống khuỷu tay, siết bụng + mông + đùi, giữ thân thẳng từ đầu đến gót, thở đều",                                             muscleGroup: "Core toàn phần",    equipment: "Không dụng cụ" },
  { id: "leg-raise",       name: "Lying Leg Raise",   nameVi: "Nằm ngửa nâng chân",        baseSets: 3, baseRepsNum: 12,   baseRepsSuffix: "",          progressionType: "reps",  description: "Nằm ngửa, tay đặt dưới hông, nâng chân lên 90° chậm, hạ có kiểm soát không chạm sàn",                                        muscleGroup: "Bụng dưới",         equipment: "Không dụng cụ" },
];

const LEGS_B: PoolExercise[] = [
  { id: "sumo-squat",      name: "Sumo Squat",        nameVi: "Squat chân rộng sumo",      baseSets: 4, baseRepsNum: 12,   baseRepsSuffix: "",          progressionType: "reps",  description: "Chân mở rộng hơn vai, ngón chân xoay 45°, hạ hông thẳng xuống — tập mông trong và đùi trong nhiều hơn",                       muscleGroup: "Đùi trong, mông",   equipment: "Tạ tay tuỳ chọn" },
  { id: "rev-lunge",       name: "Reverse Lunge",     nameVi: "Bước lùi hạ gối",           baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: " mỗi chân", progressionType: "reps",  description: "Bước một chân ra sau, hạ gối sau gần sàn, đứng thẳng trở lại — ít áp lực đầu gối hơn forward lunge",                          muscleGroup: "Đùi, mông",         equipment: "Tạ tay tuỳ chọn" },
  { id: "glute-bridge",    name: "Glute Bridge",      nameVi: "Cầu mông nằm sàn",          baseSets: 3, baseRepsNum: 15,   baseRepsSuffix: "",          progressionType: "reps",  description: "Nằm ngửa, gối gập, đẩy hông lên cao siết mông đỉnh 2 giây, hạ chậm — nâng cấp: một chân",                                     muscleGroup: "Mông, đùi sau",     equipment: "Không dụng cụ" },
  { id: "side-plank",      name: "Side Plank",        nameVi: "Chống bên hông",            baseSets: 3, baseRepsNum: null, baseRepsSuffix: "30 giây mỗi bên", progressionType: "sets", description: "Chống khuỷu tay và cạnh bàn chân, hông không chạm sàn, giữ thân thẳng hàng — stabilize cột sống và core bên",               muscleGroup: "Core hông, lưng dưới", equipment: "Không dụng cụ" },
  { id: "bicycle-crunch",  name: "Bicycle Crunch",    nameVi: "Gập bụng đạp xe",           baseSets: 3, baseRepsNum: 20,   baseRepsSuffix: "",          progressionType: "reps",  description: "Nằm ngửa, tay sau đầu, xoay thân đồng thời kéo gối đối diện vào — tập chéo bụng trên và dưới",                               muscleGroup: "Bụng, core chéo",   equipment: "Không dụng cụ" },
];

const LEGS_C: PoolExercise[] = [
  { id: "jump-squat",      name: "Jump Squat",        nameVi: "Squat rồi nhảy bật",        baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: "",          progressionType: "reps",  description: "Squat đến đùi song song sàn rồi bật nhảy cao, tiếp đất mềm mũi chân trước, gối không đổ vào trong",                           muscleGroup: "Chân, mông, tim mạch", equipment: "Không dụng cụ" },
  { id: "walk-lunge",      name: "Walking Lunge",     nameVi: "Bước lunge tiến về trước",  baseSets: 3, baseRepsNum: 12,   baseRepsSuffix: " mỗi chân", progressionType: "reps",  description: "Bước lunge liên tiếp về phía trước không dừng giữa chừng — tập balance và sức bền chân hơn lunge đứng yên",                   muscleGroup: "Đùi, mông, balance", equipment: "Tạ tay tuỳ chọn" },
  { id: "sl-deadlift",     name: "Single-leg Deadlift",nameVi: "Deadlift một chân",        baseSets: 3, baseRepsNum: 8,    baseRepsSuffix: " mỗi chân", progressionType: "reps",  description: "Đứng một chân, cúi người giữ lưng thẳng, chân sau duỗi ra sau song song với thân, tạ hạ xuống theo chân đứng",                muscleGroup: "Đùi sau, mông, balance", equipment: "Tạ tay tuỳ chọn" },
  { id: "hollow-hold",     name: "Hollow Body Hold",  nameVi: "Giữ tư thế thuyền rỗng",   baseSets: 3, baseRepsNum: null, baseRepsSuffix: "20 giây",   progressionType: "sets",  description: "Nằm ngửa, tay duỗi trên đầu, nâng vai và chân cách sàn ~15cm, lưng dưới ép xuống sàn — tư thế nền của gymnastics",           muscleGroup: "Core toàn phần",    equipment: "Không dụng cụ" },
  { id: "mtn-climber-c",   name: "Mountain Climber",  nameVi: "Chạy tại chỗ tư thế plank", baseSets: 3, baseRepsNum: null, baseRepsSuffix: "30 giây",  progressionType: "sets",  description: "Tư thế plank cao, kéo gối luân phiên về ngực nhanh, hông không nảy — kết hợp core và tim mạch",                               muscleGroup: "Core, tim mạch",    equipment: "Không dụng cụ" },
];

// ─── Full Body ────────────────────────────────────────────────────────────────

const FULLBODY_A: PoolExercise[] = [
  { id: "burpee",          name: "Burpee",            nameVi: "Nhảy xuống chống đẩy bật lên", baseSets: 3, baseRepsNum: 10, baseRepsSuffix: "",        progressionType: "reps",  description: "Từ đứng, chống tay xuống, bật chân ra sau, chống đẩy 1 cái, bật chân vào rồi bật đứng lên, vỗ tay trên đầu",                  muscleGroup: "Toàn thân, tim mạch", equipment: "Không dụng cụ" },
  { id: "jump-squat-fb",   name: "Jump Squat",        nameVi: "Squat rồi nhảy",              baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: "",        progressionType: "reps",  description: "Squat xuống đến đùi song song sàn rồi bật nhảy cao, tiếp đất mềm bằng mũi chân, gối không đổ vào trong",                      muscleGroup: "Chân, mông, tim mạch", equipment: "Không dụng cụ" },
  { id: "mtn-climber-fb",  name: "Mountain Climber",  nameVi: "Chạy tại chỗ tư thế plank",  baseSets: 3, baseRepsNum: null, baseRepsSuffix: "30 giây", progressionType: "sets",  description: "Tư thế plank cao chống tay thẳng, kéo gối luân phiên về ngực nhanh, hông không nảy",                                           muscleGroup: "Core, tim mạch",    equipment: "Không dụng cụ" },
  { id: "pushup-fb",       name: "Push-up",           nameVi: "Hít đất",                    baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: "",        progressionType: "reps",  description: "Lưng thẳng, hạ ngực xuống chậm 2 giây chạm gần sàn, đẩy lên dứt khoát",                                                        muscleGroup: "Ngực, tay sau",     equipment: "Không dụng cụ" },
];

const FULLBODY_B: PoolExercise[] = [
  { id: "squat-press",     name: "Squat to Press",    nameVi: "Squat + đẩy tạ lên",        baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: "",          progressionType: "reps",  description: "Squat xuống cầm tạ ngang vai, đứng lên đồng thời đẩy tạ thẳng lên đầu — kết hợp chân và vai trong 1 động tác",                muscleGroup: "Chân, vai, toàn thân", equipment: "Tạ tay" },
  { id: "step-up",         name: "Step-up",           nameVi: "Bước lên ghế",              baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: " mỗi chân", progressionType: "reps",  description: "Bước một chân lên ghế hoặc bậc thang, đứng thẳng, bước xuống có kiểm soát — cân bằng và đùi đơn phương",                      muscleGroup: "Đùi, mông, balance", equipment: "Ghế/bậc thang" },
  { id: "renegade-row",    name: "Renegade Row",      nameVi: "Plank kéo tạ lên",          baseSets: 3, baseRepsNum: 8,    baseRepsSuffix: " mỗi bên",  progressionType: "reps",  description: "Tư thế plank cao cầm tạ hai tay, kéo một tạ lên sườn trong khi giữ plank ổn định — lưng + core rất cao",                     muscleGroup: "Lưng, core, ngực",  equipment: "Tạ tay" },
  { id: "jumping-jack",    name: "Jumping Jack",      nameVi: "Nhảy dang tay chân",        baseSets: 3, baseRepsNum: null, baseRepsSuffix: "30 giây",   progressionType: "sets",  description: "Nhảy dang tay chân ra đồng thời, vỗ tay trên đầu, nhảy về vị trí đứng thẳng — khởi động toàn thân và tim mạch",              muscleGroup: "Toàn thân, tim mạch", equipment: "Không dụng cụ" },
  { id: "db-thruster",     name: "DB Thruster",       nameVi: "Squat + đẩy tạ liên tục",   baseSets: 3, baseRepsNum: 8,    baseRepsSuffix: "",          progressionType: "reps",  description: "Tạ ngang vai, squat sâu, sử dụng đà đứng lên để đẩy tạ thẳng lên đầu trong một động tác liên tục — bài tập CrossFit kinh điển", muscleGroup: "Toàn thân",        equipment: "Tạ tay" },
];

const FULLBODY_C: PoolExercise[] = [
  { id: "lateral-lunge",   name: "Lateral Lunge",     nameVi: "Lunge sang ngang",          baseSets: 3, baseRepsNum: 10,   baseRepsSuffix: " mỗi bên",  progressionType: "reps",  description: "Bước rộng sang một bên, hạ hông về phía chân đó, giữ chân còn lại thẳng, đứng lên — tập đùi trong và mông",                  muscleGroup: "Đùi trong, mông",   equipment: "Không dụng cụ" },
  { id: "pushup-to-t",     name: "Push-up to T",      nameVi: "Hít đất xoay người",        baseSets: 3, baseRepsNum: 8,    baseRepsSuffix: " mỗi bên",  progressionType: "reps",  description: "Thực hiện hít đất, sau khi đẩy lên xoay người sang một bên giơ tay lên trần — kết hợp ngực và core bên",                     muscleGroup: "Ngực, core, vai",   equipment: "Không dụng cụ" },
  { id: "high-knees",      name: "High Knees",        nameVi: "Chạy nâng cao gối",         baseSets: 3, baseRepsNum: null, baseRepsSuffix: "30 giây",   progressionType: "sets",  description: "Chạy tại chỗ nâng gối lên ngang hông, tay đánh tự nhiên, giữ nhịp nhanh đều — tim mạch + đùi trước",                         muscleGroup: "Tim mạch, đùi",     equipment: "Không dụng cụ" },
  { id: "glute-bridge-march",name:"Glute Bridge March",nameVi:"Cầu mông đá chân",          baseSets: 3, baseRepsNum: 12,   baseRepsSuffix: " mỗi chân", progressionType: "reps",  description: "Giữ tư thế cầu mông, luân phiên co gối lên cao trong khi hông không hạ xuống — mông + lõi ổn định",                          muscleGroup: "Mông, core",        equipment: "Không dụng cụ" },
  { id: "db-swing",        name: "DB Swing",          nameVi: "Vung tạ như Kettlebell",    baseSets: 3, baseRepsNum: 12,   baseRepsSuffix: "",          progressionType: "reps",  description: "Cầm tạ hai tay, đẩy hông ra sau (hinge), vung tạ lên ngang ngực bằng lực hông — toàn thân, tim mạch và posterior chain",    muscleGroup: "Mông, đùi sau, lưng", equipment: "Tạ tay" },
];

// ─── Pool index maps ──────────────────────────────────────────────────────────

type DayType = "push" | "pull" | "legs" | "fullbody";

const POOL_MAP: Record<DayType, Record<"A" | "B" | "C", PoolExercise[]>> = {
  push:     { A: PUSH_A,     B: PUSH_B,     C: PUSH_C     },
  pull:     { A: PULL_A,     B: PULL_B,     C: PULL_C     },
  legs:     { A: LEGS_A,     B: LEGS_B,     C: LEGS_C     },
  fullbody: { A: FULLBODY_A, B: FULLBODY_B, C: FULLBODY_C },
};

const DAY_TYPE: Record<number, DayType> = {
  0: "push",     // T2
  2: "pull",     // T4
  4: "legs",     // T6
  5: "fullbody", // T7
};

export function getWorkoutForDay(
  dayIndex: number,
  meta: WeekMeta
): Exercise[] {
  const dayType = DAY_TYPE[dayIndex];
  if (!dayType) return [];

  const pool = POOL_MAP[dayType][meta.variant];
  return pool.map((p) => buildExercise(p, meta.progressLevel, meta.isDeload));
}
