import { useId } from "react";
import type { FilmStyle } from "@/lib/types";

export type View = "outside" | "inside";

// İçeriden bakış: pencereden görünen şehir manzarası.
function CityScene({ night }: { night: boolean }) {
  const id = useId();
  const buildings = [
    [20, 270, 70], [100, 210, 62], [172, 300, 80], [262, 180, 58], [330, 250, 90],
    [430, 200, 66], [506, 290, 74], [590, 160, 60], [660, 260, 78], [748, 220, 52],
  ];
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="size-full">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night ? "#050b1f" : "#4aa8f0"} />
          <stop offset="1" stopColor={night ? "#1d2a55" : "#d9f0ff"} />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill={`url(#${id})`} />
      {night ? (
        <>
          <circle cx="640" cy="80" r="30" fill="#f1f5f9" />
          <circle cx="654" cy="72" r="26" fill="#0a1330" />
          {[60, 140, 230, 340, 420, 500, 560, 720].map((x, i) => (
            <circle key={x} cx={x} cy={40 + ((i * 47) % 110)} r="1.8" fill="#fff" />
          ))}
        </>
      ) : (
        <>
          <circle cx="640" cy="90" r="60" fill="#fff7c2" opacity="0.55" />
          <circle cx="640" cy="90" r="34" fill="#ffd84d" />
          <g fill="#fff" opacity="0.9">
            <ellipse cx="180" cy="90" rx="70" ry="20" />
            <ellipse cx="215" cy="76" rx="40" ry="22" />
            <ellipse cx="440" cy="130" rx="55" ry="15" />
          </g>
        </>
      )}
      {buildings.map(([x, y, w], i) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={500 - y} fill={night ? "#0b1226" : i % 2 ? "#7c93b0" : "#54708f"} />
          {Array.from({ length: 24 }, (_, n) => (
            <rect
              key={n}
              x={x + 9 + (n % 3) * ((w - 18) / 3)}
              y={y + 14 + Math.floor(n / 3) * 26}
              width={(w - 18) / 3 - 7}
              height="12"
              fill={night ? ((n + i) % 3 === 0 ? "#ffd77a" : "#1a2547") : "#cfe6fb"}
              opacity={night ? 1 : 0.75}
            />
          ))}
        </g>
      ))}
      {[40, 130, 240, 390, 480, 620, 710, 790].map((x, i) => (
        <circle key={x} cx={x} cy={470 + (i % 3) * 8} r={44 + (i % 2) * 12} fill={night ? "#07170f" : i % 2 ? "#2f8f5b" : "#3fa56b"} />
      ))}
    </svg>
  );
}

// Dışarıdan bakış: camın arkasındaki oda.
function RoomScene({ night }: { night: boolean }) {
  const id = useId();
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="size-full">
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor="#ffd98a" stopOpacity={night ? 0.95 : 0.3} />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="500" fill={night ? "#b9803f" : "#d9cfc2"} />
      <rect y="380" width="800" height="120" fill={night ? "#5d3a20" : "#9c7a58"} />
      <rect x="90" y="90" width="150" height="110" rx="6" fill="#f8f4ec" />
      <path d="M102 188l40-50 30 34 24-24 32 40Z" fill="#3b82a0" />
      <circle cx="205" cy="115" r="12" fill="#f4a63b" />
      <rect x="560" y="70" width="170" height="14" rx="4" fill="#6b4a32" />
      {[572, 592, 612, 640, 690].map((x, i) => (
        <rect key={x} x={x} y={30 + (i % 3) * 6} width="14" height={40 - (i % 3) * 6} fill={["#b0413e", "#2f6f8f", "#e0a83c", "#44624a", "#73508c"][i]} />
      ))}
      {/* Koltuk */}
      <rect x="180" y="270" width="380" height="110" rx="30" fill="#2f4a68" />
      <rect x="160" y="320" width="420" height="90" rx="28" fill="#3b5b7f" />
      <rect x="215" y="295" width="90" height="70" rx="18" fill="#e8b04b" />
      <rect x="440" y="295" width="90" height="70" rx="18" fill="#d9e2ec" />
      {/* Oturan kişi */}
      <circle cx="375" cy="240" r="32" fill="#8a5a44" />
      <path d="M322 360c0-55 22-90 53-90s53 35 53 90Z" fill="#c2503f" />
      {/* Bitki */}
      <path d="M660 420h60l-10 60h-40Z" fill="#b4603f" />
      <g fill="#2f7d52">
        <ellipse cx="690" cy="370" rx="22" ry="62" />
        <ellipse cx="660" cy="390" rx="18" ry="48" transform="rotate(-35 660 390)" />
        <ellipse cx="722" cy="390" rx="18" ry="48" transform="rotate(35 722 390)" />
      </g>
      {/* Lambader */}
      <circle cx="110" cy="260" r="150" fill={`url(#${id})`} />
      <rect x="106" y="265" width="8" height="190" fill="#33291f" />
      <path d="M72 270l18-55h40l18 55Z" fill={night ? "#ffe7ae" : "#efe3c8"} />
    </svg>
  );
}

const STRIPES = "repeating-linear-gradient(to bottom, #000 0 26px, transparent 26px 42px)";

function filmOverlay(film: FilmStyle, view: View, night: boolean): React.CSSProperties {
  const outside = view === "outside";
  switch (film) {
    case "mirror":
      // Ayna etkisi ışığın güçlü olduğu taraftan görülür.
      if (outside && !night) {
        return {
          background:
            "linear-gradient(125deg, rgb(125 165 205 / .95), rgb(226 240 255 / .9) 28%, rgb(74 112 152 / .96) 55%, rgb(176 205 235 / .93) 72%, rgb(90 128 168 / .95))",
        };
      }
      if (outside) return { background: "linear-gradient(125deg, rgb(120 160 200 / .28), rgb(40 60 90 / .18))" };
      return { background: night ? "rgb(70 90 120 / .5)" : "rgb(20 35 60 / .32)" };
    case "tint":
      return {
        background: outside
          ? "linear-gradient(125deg, rgb(8 12 20 / .78), rgb(30 40 55 / .62) 45%, rgb(8 12 20 / .76))"
          : "rgb(12 18 28 / .42)",
      };
    case "frosted":
      return { background: "linear-gradient(125deg, rgb(248 250 252 / .52), rgb(203 213 225 / .4))" };
    case "striped":
      return { background: "rgb(248 250 252 / .62)", maskImage: STRIPES };
    case "thermal":
      return { background: "linear-gradient(125deg, rgb(176 118 62 / .34), rgb(120 140 130 / .2))" };
    case "clear":
      return {
        background:
          "linear-gradient(115deg, transparent 30%, rgb(255 255 255 / .22) 42%, transparent 50%, rgb(255 255 255 / .12) 68%, transparent 75%)",
      };
  }
}

export function WindowScene({
  view = "outside",
  night = false,
  film,
}: {
  view?: View;
  night?: boolean;
  film?: FilmStyle;
}) {
  const Scene = view === "outside" ? RoomScene : CityScene;
  const blurred = <div className="absolute -inset-6 blur-[11px]"><Scene night={night} /></div>;

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {film === "frosted" ? blurred : <Scene night={night} />}
      {film === "striped" && (
        <div className="absolute inset-0 overflow-hidden" style={{ maskImage: STRIPES }}>
          {blurred}
        </div>
      )}
      {film && <div className="absolute inset-0" style={filmOverlay(film, view, night)} />}
      {/* Doğrama */}
      <div className="absolute inset-0 border-[10px] border-slate-800/90" />
      <div className="absolute inset-y-0 left-1/3 w-2 bg-slate-800/90" />
      <div className="absolute inset-y-0 left-2/3 w-2 bg-slate-800/90" />
    </div>
  );
}
