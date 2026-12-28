"use client";

import { useState } from "react";
import { FILMS, FILM_STYLES } from "@/lib/films";
import type { FilmStyle } from "@/lib/types";
import { Icon } from "../icons";
import { BeforeAfter } from "./before-after";
import { WindowScene, type View } from "./window-scene";

function Toggle<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string; icon: "eye" | "sun" | "moon" | "pin" }[];
}) {
  return (
    <div className="grid grid-cols-2 gap-1 rounded-full bg-white/10 p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={`flex min-h-10 items-center justify-center gap-1.5 rounded-full px-3 text-sm font-semibold transition ${
            value === option.value ? "bg-white text-ink" : "text-slate-300 hover:text-white"
          }`}
        >
          <Icon name={option.icon} className="size-4" />
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function FilmSimulator({ initialFilm = "mirror" }: { initialFilm?: FilmStyle }) {
  const [film, setFilm] = useState<FilmStyle>(initialFilm);
  const [view, setView] = useState<View>("outside");
  const [time, setTime] = useState<"day" | "night">("day");
  const night = time === "night";
  const info = FILMS[film];

  const metrics = [
    { label: "Mahremiyet", value: film === "mirror" && night ? 10 : info.privacy },
    { label: "Isı engelleme", value: info.heat },
    { label: "Işık geçirgenliği", value: info.light },
    { label: "UV koruması", value: info.uv },
  ];

  return (
    <div className="rounded-[2rem] bg-ink p-3 text-white shadow-2xl shadow-sky-900/20 sm:p-6">
      <div className="flex snap-x gap-2 overflow-x-auto pb-3 [scrollbar-width:none]">
        {FILM_STYLES.map((style) => (
          <button
            key={style}
            type="button"
            aria-pressed={film === style}
            onClick={() => setFilm(style)}
            className={`min-h-11 shrink-0 snap-start rounded-full border px-4 text-sm font-semibold transition ${
              film === style
                ? "border-sky-400 bg-sky-400 text-ink"
                : "border-white/15 text-slate-200 hover:border-white/40"
            }`}
          >
            {FILMS[style].name}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_290px]">
        <BeforeAfter
          before={<WindowScene view={view} night={night} />}
          after={<WindowScene view={view} night={night} film={film} />}
        />

        <div className="flex flex-col gap-4 rounded-2xl bg-white/5 p-4">
          <Toggle
            value={view}
            onChange={setView}
            options={[
              { value: "outside", label: "Dışarıdan", icon: "eye" },
              { value: "inside", label: "İçeriden", icon: "pin" },
            ]}
          />
          <Toggle
            value={time}
            onChange={setTime}
            options={[
              { value: "day", label: "Gündüz", icon: "sun" },
              { value: "night", label: "Gece", icon: "moon" },
            ]}
          />
          <dl className="space-y-3">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <div className="mb-1 flex justify-between text-sm">
                  <dt className="text-slate-300">{metric.label}</dt>
                  <dd className="font-bold tabular-nums">%{metric.value}</dd>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-300 transition-[width] duration-500"
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
              </div>
            ))}
          </dl>
          <p className="text-sm leading-relaxed text-slate-300">{info.note}</p>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-slate-400">
        Temsili görünüm ve yaklaşık değerlerdir; seçilen ürüne ve cam tipine göre değişir.
      </p>
    </div>
  );
}
