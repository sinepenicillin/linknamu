// 장식용 배경: 대서양 바닷속 (그라데이션 + 빛줄기 + 해초 + 물고기 + 기포)
// 모두 CSS 애니메이션이라 JS가 필요 없습니다.

type FishSpec = {
  top: string;
  size: number;
  duration: number;
  delay: number;
  dir: "ltr" | "rtl";
  color: string;
  opacity: number;
};

const fishes: FishSpec[] = [
  { top: "14%", size: 34, duration: 46, delay: -8, dir: "ltr", color: "#fcd34d", opacity: 0.85 },
  { top: "26%", size: 22, duration: 38, delay: -22, dir: "rtl", color: "#7dd3fc", opacity: 0.7 },
  { top: "38%", size: 44, duration: 62, delay: -30, dir: "ltr", color: "#fdba74", opacity: 0.8 },
  { top: "52%", size: 26, duration: 44, delay: -3, dir: "rtl", color: "#a5f3fc", opacity: 0.7 },
  { top: "63%", size: 30, duration: 54, delay: -40, dir: "ltr", color: "#5eead4", opacity: 0.75 },
  { top: "74%", size: 20, duration: 36, delay: -14, dir: "rtl", color: "#fcd34d", opacity: 0.65 },
];

function Fish({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 48 28" width="100%" height="100%" aria-hidden>
      <path d="M2 14 L14 3 L14 25 Z" fill={color} opacity="0.85" />
      <ellipse cx="29" cy="14" rx="17" ry="10" fill={color} />
      <path d="M24 5 Q30 0 36 5 Z" fill={color} opacity="0.8" />
      <circle cx="38" cy="11.5" r="1.8" fill="#0c4a6e" />
    </svg>
  );
}

type BladeSpec = { x: string; h: number; w: number; color: string; dur: number; delay: number };

const blades: BladeSpec[] = [
  { x: "2%", h: 190, w: 34, color: "#0f766e", dur: 6, delay: 0 },
  { x: "9%", h: 130, w: 28, color: "#15803d", dur: 7, delay: -2 },
  { x: "17%", h: 220, w: 36, color: "#047857", dur: 8, delay: -4 },
  { x: "30%", h: 110, w: 26, color: "#16a34a", dur: 6.5, delay: -1 },
  { x: "46%", h: 90, w: 24, color: "#0f766e", dur: 7.5, delay: -3 },
  { x: "62%", h: 120, w: 28, color: "#15803d", dur: 6.8, delay: -5 },
  { x: "76%", h: 210, w: 36, color: "#047857", dur: 8.5, delay: -2 },
  { x: "86%", h: 140, w: 30, color: "#16a34a", dur: 7, delay: -6 },
  { x: "94%", h: 200, w: 34, color: "#0f766e", dur: 6.2, delay: -1 },
];

function Seaweed({ blade }: { blade: BladeSpec }) {
  return (
    <svg
      className="ocean-sway absolute bottom-0"
      style={
        {
          left: blade.x,
          width: blade.w,
          height: blade.h,
          animationDuration: `${blade.dur}s`,
          animationDelay: `${blade.delay}s`,
        } as React.CSSProperties
      }
      viewBox="0 0 30 200"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        d="M15 200 C2 165 28 140 15 105 C2 70 28 45 15 0 C22 45 30 70 20 105 C30 140 24 165 15 200 Z"
        fill={blade.color}
        opacity="0.8"
      />
    </svg>
  );
}

const bubbles = [
  { left: "12%", size: 8, dur: 16, delay: -3 },
  { left: "28%", size: 5, dur: 20, delay: -11 },
  { left: "55%", size: 10, dur: 18, delay: -6 },
  { left: "71%", size: 6, dur: 22, delay: -15 },
  { left: "88%", size: 9, dur: 17, delay: -9 },
];

export default function OceanBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* 바다 색 */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-600 via-blue-700 to-blue-950 transition-colors dark:from-blue-900 dark:via-blue-950 dark:to-slate-950" />

      {/* 수면에서 내려오는 빛줄기 */}
      <div className="ocean-rays absolute inset-x-0 top-0 h-3/4 opacity-40 dark:opacity-20" />

      {/* 기포 */}
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="ocean-bubble absolute bottom-0 rounded-full border border-white/40 bg-white/10"
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}

      {/* 물고기 */}
      {fishes.map((f, i) => (
        <div
          key={i}
          className={`absolute left-0 ${f.dir === "ltr" ? "ocean-swim-ltr" : "ocean-swim-rtl"}`}
          style={{
            top: f.top,
            width: f.size * 1.7,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        >
          <div
            className="ocean-bob h-full w-full"
            style={{ transform: f.dir === "rtl" ? "scaleX(-1)" : undefined }}
          >
            <Fish color={f.color} />
          </div>
        </div>
      ))}

      {/* 해초 */}
      <div className="absolute inset-x-0 bottom-0 h-56">
        {blades.map((b, i) => (
          <Seaweed key={i} blade={b} />
        ))}
      </div>

      {/* 바닥 쪽을 살짝 어둡게 해서 해초가 자연스럽게 묻히도록 */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-blue-950/70 to-transparent" />
    </div>
  );
}
