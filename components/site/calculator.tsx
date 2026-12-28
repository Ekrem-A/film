"use client";

import Link from "next/link";
import { useState } from "react";
import { formatTL, whatsappHref } from "@/lib/utils";
import { Icon, WhatsAppIcon } from "../icons";

const ROLL_CM = 152;

interface Pane {
  id: number;
  width: string;
  height: string;
  quantity: string;
}

// Parçanın iki yönünü de dener, rulodan en az metraj harcayanı seçer.
function rollLength(width: number, height: number, quantity: number) {
  const layout = (across: number, along: number) => {
    const perRow = Math.floor(ROLL_CM / across);
    return perRow >= 1
      ? Math.ceil(quantity / perRow) * along
      : Math.ceil(across / ROLL_CM) * along * quantity;
  };
  return Math.min(layout(width, height), layout(height, width));
}

export function Calculator({
  films,
  minPrice,
  vatRate,
  whatsapp,
}: {
  films: { name: string; price: number | null }[];
  minPrice: number;
  vatRate: number;
  whatsapp: string;
}) {
  const [filmIndex, setFilmIndex] = useState(0);
  const [panes, setPanes] = useState<Pane[]>([{ id: 1, width: "100", height: "150", quantity: "2" }]);
  const film = films[filmIndex];

  const valid = panes
    .map((p) => ({
      width: Number(p.width),
      height: Number(p.height),
      quantity: Math.floor(Number(p.quantity)),
    }))
    .filter((p) => p.width > 0 && p.height > 0 && p.quantity > 0);

  const net = valid.reduce((sum, p) => sum + (p.width * p.height * p.quantity) / 10000, 0);
  const used = valid.reduce((sum, p) => sum + (rollLength(p.width, p.height, p.quantity) * ROLL_CM) / 10000, 0);
  const waste = used > 0 ? Math.max(0, Math.round((1 - net / used) * 100)) : 0;
  const subtotal = film?.price && used > 0 ? Math.max(used * film.price, minPrice) : null;
  const vat = subtotal ? (subtotal * vatRate) / 100 : 0;

  const update = (id: number, key: keyof Omit<Pane, "id">, value: string) =>
    setPanes((list) => list.map((p) => (p.id === id ? { ...p, [key]: value } : p)));

  const addPane = () =>
    setPanes((list) => [...list, { id: Math.max(0, ...list.map((p) => p.id)) + 1, width: "", height: "", quantity: "1" }]);

  const summary = [
    "Merhaba, cam filmi teklifi almak istiyorum.",
    `Film: ${film?.name ?? "-"}`,
    ...valid.map((p) => `- ${p.width} x ${p.height} cm, ${p.quantity} adet`),
    `Net alan: ${net.toFixed(2)} m²`,
  ].join("\n");

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
      <div className="card p-4 sm:p-7">
        <label className="label" htmlFor="film">Film türü</label>
        <select id="film" className="input" value={filmIndex} onChange={(e) => setFilmIndex(Number(e.target.value))}>
          {films.map((f, i) => (
            <option key={f.name} value={i}>{f.name}</option>
          ))}
        </select>

        <h2 className="mb-3 mt-7 text-lg font-bold">Cam ölçüleri</h2>
        <ul className="space-y-3">
          {panes.map((pane, index) => (
            <li key={pane.id} className="rounded-2xl bg-slate-50 p-3 sm:p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-600">{index + 1}. cam</span>
                {panes.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setPanes((list) => list.filter((p) => p.id !== pane.id))}
                    className="grid size-9 place-items-center rounded-full text-slate-500 hover:bg-red-50 hover:text-red-600"
                    aria-label={`${index + 1}. camı sil`}
                  >
                    <Icon name="trash" className="size-4" />
                  </button>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {(
                  [
                    ["width", "En (cm)"],
                    ["height", "Boy (cm)"],
                    ["quantity", "Adet"],
                  ] as const
                ).map(([key, label]) => (
                  <label key={key} className="text-xs font-semibold text-slate-600">
                    {label}
                    <input
                      type="number"
                      inputMode="numeric"
                      min={1}
                      value={pane[key]}
                      onChange={(e) => update(pane.id, key, e.target.value)}
                      className="input mt-1 px-3"
                    />
                  </label>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <button type="button" onClick={addPane} className="btn btn-outline mt-4 w-full sm:w-auto">
          <Icon name="plus" /> Cam ekle
        </button>
      </div>

      <aside className="rounded-3xl bg-ink p-6 text-white lg:sticky lg:top-24" aria-live="polite">
        <h2 className="text-lg font-bold">Özet</h2>
        <dl className="mt-4 space-y-3 text-sm">
          {[
            ["Net cam alanı", `${net.toFixed(2)} m²`],
            [`Rulo sarfiyatı (${ROLL_CM} cm)`, `${used.toFixed(2)} m²`],
            ["Tahmini fire", `%${waste}`],
            ...(subtotal
              ? [
                  ["Ara toplam", formatTL(subtotal)],
                  [`KDV (%${vatRate})`, formatTL(vat)],
                ]
              : []),
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 border-b border-white/10 pb-2">
              <dt className="text-slate-300">{label}</dt>
              <dd className="font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>

        {subtotal ? (
          <>
            <p className="mt-5 text-sm text-slate-300">Tahmini toplam</p>
            <p className="bg-gradient-to-r from-sky-300 to-cyan-200 bg-clip-text text-4xl font-extrabold text-transparent">
              {formatTL(subtotal + vat)}
            </p>
            {minPrice > 0 && subtotal === minPrice && (
              <p className="mt-1 text-xs text-amber-300">Minimum iş bedeli uygulandı.</p>
            )}
          </>
        ) : (
          <p className="mt-5 rounded-xl bg-white/10 p-3 text-sm text-slate-200">
            Bu ölçüler için fiyatı teklif isteyerek öğrenebilirsiniz.
          </p>
        )}

        {whatsapp ? (
          <a href={whatsappHref(whatsapp, summary)} target="_blank" rel="noopener noreferrer" className="btn mt-5 w-full bg-emerald-500 text-white">
            <WhatsAppIcon /> WhatsApp ile teklif al
          </a>
        ) : (
          <Link href="/contact" className="btn btn-primary mt-5 w-full">
            Teklif iste <Icon name="arrow" />
          </Link>
        )}
        <p className="mt-3 text-xs leading-relaxed text-slate-400">
          Sonuç ön bilgidir. Kesin fiyat; cam tipi, erişim koşulları ve yerinde ölçüme göre belirlenir.
        </p>
      </aside>
    </div>
  );
}
