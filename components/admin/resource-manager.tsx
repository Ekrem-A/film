"use client";

import { useState, useTransition } from "react";
import { deleteRecord, saveRecord } from "@/lib/actions/admin";
import { RESOURCES, type Field, type Resource, type ResourceKey } from "@/lib/admin-resources";
import { createUpload } from "@/lib/actions/upload";
import { compressImage } from "@/lib/compress-image";
import { IMAGE_TYPES, MAX_IMAGE_BYTES, MAX_SOURCE_BYTES } from "@/lib/media";
import { Icon } from "../icons";

type Row = Record<string, unknown> & { id: string };

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

function toValues(resource: Resource, row?: Row) {
  return Object.fromEntries(
    resource.fields.map((field) => {
      const value = row?.[field.name];
      const fallback = field.type === "select" ? (field.options?.[0]?.value ?? "") : "";
      return [field.name, Array.isArray(value) ? value.join("\n") : String(value ?? fallback)];
    }),
  );
}

function ImageField({
  folder,
  value,
  onChange,
  onBusy,
}: {
  folder: ResourceKey;
  value: string;
  onChange: (url: string) => void;
  onBusy: (busy: boolean) => void;
}) {
  const [status, setStatus] = useState<{ busy?: boolean; error?: string; info?: string }>({});

  async function upload(file: File) {
    if (!Object.hasOwn(IMAGE_TYPES, file.type)) return setStatus({ error: "JPG, PNG, WEBP veya AVIF yükleyin." });
    if (file.size > MAX_SOURCE_BYTES) return setStatus({ error: "Görsel 30 MB'dan küçük olmalı." });

    setStatus({ busy: true });
    onBusy(true);
    try {
      const image = await compressImage(file).catch(() => null);
      if (!image) return setStatus({ error: "Görsel okunamadı, başka bir dosya deneyin." });
      if (image.size > MAX_IMAGE_BYTES) return setStatus({ error: "Görsel sıkıştırıldıktan sonra da 5 MB'dan büyük." });

      const target = await createUpload(folder, image.type, image.size);
      if ("error" in target) return setStatus({ error: target.error });

      const response = await fetch(target.uploadUrl, { method: "PUT", headers: target.headers, body: image });
      if (!response.ok) return setStatus({ error: `Yüklenemedi (${response.status}).` });

      setStatus({ info: `Yüklendi: ${formatSize(file.size)} → ${formatSize(image.size)}` });
      onChange(target.publicUrl);
    } catch {
      setStatus({ error: "Yüklenemedi. Bağlantınızı ve R2 CORS ayarını kontrol edin." });
    } finally {
      onBusy(false);
    }
  }

  return (
    <div>
      {value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="Yüklenen görsel" className="mb-2 h-36 rounded-xl object-cover" />
      )}
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="file"
          accept={Object.keys(IMAGE_TYPES).join(",")}
          disabled={status.busy}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void upload(file);
            e.target.value = "";
          }}
          className="max-w-full text-sm file:mr-3 file:min-h-10 file:rounded-full file:border-0 file:bg-slate-200 file:px-4 file:font-semibold"
        />
        {value && (
          <button type="button" onClick={() => onChange("")} className="text-sm font-semibold text-red-600">Görseli kaldır</button>
        )}
      </div>
      {status.busy && <p className="mt-2 text-sm text-slate-500">Yükleniyor...</p>}
      {status.info && <p className="mt-2 text-sm text-emerald-600">{status.info}</p>}
      {status.error && <p role="alert" className="mt-2 text-sm text-red-600">{status.error}</p>}
    </div>
  );
}

export function ResourceManager({ resourceKey, items }: { resourceKey: ResourceKey; items: Row[] }) {
  const resource: Resource = RESOURCES[resourceKey];
  const [editing, setEditing] = useState<{ id: string | null; values: Record<string, string> } | null>(null);
  const [error, setError] = useState("");
  const [uploads, setUploads] = useState(0);
  const [pending, startTransition] = useTransition();

  const open = (row?: Row) => {
    setError("");
    setEditing({ id: row?.id ?? null, values: toValues(resource, row) });
  };

  const setValue = (name: string, value: string) =>
    setEditing((current) => current && { ...current, values: { ...current.values, [name]: value } });

  function save(event: React.FormEvent) {
    event.preventDefault();
    if (!editing) return;
    setError("");
    startTransition(async () => {
      const result = await saveRecord(resourceKey, editing.id, editing.values);
      if (result.error) setError(result.error);
      else setEditing(null);
    });
  }

  function remove(row: Row) {
    if (!window.confirm(`"${row[resource.titleField]}" silinsin mi? Bu işlem geri alınamaz.`)) return;
    setError("");
    startTransition(async () => {
      const result = await deleteRecord(resourceKey, row.id);
      if (result.error) setError(result.error);
    });
  }

  const control = (field: Field, value: string) => {
    const common = {
      id: field.name,
      value,
      className: "input",
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        setValue(field.name, e.target.value),
    };
    if (field.type === "textarea" || field.type === "list") return <textarea {...common} rows={field.rows ?? 4} />;
    if (field.type === "select") {
      return (
        <select {...common}>
          {field.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      );
    }
    return <input {...common} inputMode={field.type === "number" ? "decimal" : undefined} required={field.required} />;
  };

  if (editing) {
    return (
      <form onSubmit={save} className="card max-w-3xl space-y-5 p-5 sm:p-7">
        <h2 className="text-lg font-bold">{editing.id ? "Düzenle" : `Yeni ${resource.singular}`}</h2>
        {resource.fields.map((field) => (
          <div key={field.name}>
            <label className="label" htmlFor={field.name}>
              {field.label}{field.required && " *"}
            </label>
            {field.type === "image" ? (
              <ImageField
                folder={resourceKey}
                value={editing.values[field.name]}
                onChange={(url) => setValue(field.name, url)}
                onBusy={(busy) => setUploads((n) => n + (busy ? 1 : -1))}
              />
            ) : (
              control(field, editing.values[field.name])
            )}
            {field.help && <p className="mt-1 text-xs text-slate-500">{field.help}</p>}
          </div>
        ))}
        {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p>}
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="submit" disabled={pending || uploads > 0} className="btn btn-dark">
            {pending ? "Kaydediliyor..." : "Kaydet"}
          </button>
          <button type="button" onClick={() => setEditing(null)} className="btn btn-outline">Vazgeç</button>
        </div>
      </form>
    );
  }

  return (
    <div>
      <button type="button" onClick={() => open()} className="btn btn-dark mb-4 w-full sm:w-auto">
        <Icon name="plus" /> Yeni {resource.singular}
      </button>
      {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {items.length === 0 ? (
        <p className="card p-8 text-center text-slate-500">
          Henüz kayıt yok.{resourceKey !== "portfolio" && " Sitede şimdilik örnek içerik gösteriliyor."}
        </p>
      ) : (
        <ul className="space-y-3">
          {items.map((row) => (
            <li key={row.id} className="card flex flex-wrap items-center gap-3 p-4">
              {typeof row[resource.imageField] === "string" && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={row[resource.imageField] as string} alt="" className="size-14 rounded-xl object-cover" />
              )}
              <div className="min-w-0 grow basis-40">
                <p className="break-words font-semibold">{String(row[resource.titleField])}</p>
                {resourceKey === "blog" && (
                  <p className={`text-sm font-medium ${row.status === "published" ? "text-emerald-600" : "text-amber-600"}`}>
                    {row.status === "published" ? "Yayında" : "Taslak"}
                  </p>
                )}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => open(row)} className="btn btn-outline min-h-10 px-4 text-sm">Düzenle</button>
                <button type="button" onClick={() => remove(row)} disabled={pending} className="btn min-h-10 px-4 text-sm text-red-600 hover:bg-red-50">
                  Sil
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
