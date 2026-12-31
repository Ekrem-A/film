import Image, { type StaticImageData } from "next/image";
import type { FilmStyle } from "@/lib/types";
import cityDay from "@/public/scenes/city-day.jpg";
import cityNight from "@/public/scenes/city-night.jpg";
import room from "@/public/scenes/room.jpg";

export type View = "outside" | "inside";

// Fotoğraflar CC0: Wikimedia Commons (İstanbul gündüz), rawpixel (Boğaz gece, salon).
function Photo({ src, eager, className = "" }: { src: StaticImageData; eager?: boolean; className?: string }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes="(min-width: 1024px) 50vw, 100vw"
      placeholder="blur"
      loading={eager ? "eager" : "lazy"}
      className={`object-cover ${className}`}
    />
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
            "linear-gradient(125deg, rgb(125 165 205 / .55), rgb(226 240 255 / .4) 28%, rgb(74 112 152 / .6) 55%, rgb(176 205 235 / .45) 72%, rgb(90 128 168 / .55))",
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
  eager,
}: {
  view?: View;
  night?: boolean;
  film?: FilmStyle;
  eager?: boolean;
}) {
  // Dışarıdan bakınca camın arkasındaki oda, içeriden bakınca İstanbul manzarası görünür.
  const scene =
    view === "outside" ? (
      <Photo src={room} eager={eager} className={night ? "brightness-90 sepia-[.25]" : ""} />
    ) : (
      <Photo src={night ? cityNight : cityDay} eager={eager} />
    );
  const blurred = <div className="absolute -inset-6 blur-[11px]">{scene}</div>;

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {film === "frosted" ? blurred : scene}
      {film === "striped" && (
        <div className="absolute inset-0 overflow-hidden" style={{ maskImage: STRIPES }}>
          {blurred}
        </div>
      )}
      {/* Ayna film gündüz dışarıdan manzarayı yansıtır. */}
      {film === "mirror" && view === "outside" && !night && <Photo src={cityDay} eager={eager} className="-scale-x-100" />}
      {film && <div className="absolute inset-0" style={filmOverlay(film, view, night)} />}
      {/* Doğrama */}
      <div className="absolute inset-0 border-[10px] border-slate-800/90" />
      <div className="absolute inset-y-0 left-1/3 w-2 bg-slate-800/90" />
      <div className="absolute inset-y-0 left-2/3 w-2 bg-slate-800/90" />
    </div>
  );
}
