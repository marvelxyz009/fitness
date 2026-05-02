"use client";

const NOTES = [
  {
    icon: "💧",
    title: "Nước uống",
    text: "Uống tối thiểu 2L/ngày. Sáng thức dậy uống 1 ly 300ml ngay. Trước tập 30 phút uống 500ml.",
  },
  {
    icon: "😴",
    title: "Ngủ",
    text: "Ngủ 7–8 tiếng mỗi đêm. Cơ phát triển khi nghỉ, không phải khi tập.",
  },
  {
    icon: "🚶",
    title: "Đi bộ",
    text: "Đi bộ 20–30 phút mỗi buổi sáng và tối. Đi bộ nhẹ, không chạy bộ để tiết kiệm năng lượng.",
  },
  {
    icon: "⚖️",
    title: "Cân nặng",
    text: "Cân vào buổi sáng sau khi đi vệ sinh, trước khi ăn uống. Ghi lại mỗi tuần.",
  },
  {
    icon: "🎯",
    title: "Mục tiêu",
    text: "Giai đoạn 1: giảm mỡ, giữ cơ. Về khoảng 68–70kg thì chuyển sang giai đoạn 2: tăng calo, săn cơ.",
  },
  {
    icon: "🍽️",
    title: "Ăn uống",
    text: "Không bỏ bữa. Ngày nghỉ vẫn ăn đủ protein. Chủ nhật có thể linh hoạt 1 bữa ngoài.",
  },
];

export default function FitnessNotes() {
  return (
    <div className="rounded-2xl bg-slate-800/60 border border-slate-700/40 p-4">
      <p className="text-sm font-semibold text-white mb-3">Lưu ý quan trọng</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {NOTES.map((note) => (
          <div
            key={note.title}
            className="rounded-xl bg-slate-700/30 border border-slate-600/20 p-3"
          >
            <p className="text-sm font-semibold text-white mb-1">
              {note.icon} {note.title}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">{note.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
