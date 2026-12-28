"use client";

import { useActionState, useState } from "react";
import { saveSettings, type ActionResult } from "@/lib/actions/admin";
import { SETTING_FIELDS, type SiteSettings } from "@/lib/constants";

const initialState: ActionResult = {};

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [state, action, pending] = useActionState(saveSettings, initialState);
  const [values, setValues] = useState(settings);

  return (
    <form action={action} className="card max-w-3xl space-y-4 p-5 sm:p-7">
      {SETTING_FIELDS.map((field) => (
        <label key={field.key} className="block">
          <span className="label">{field.label}</span>
          <input
            name={field.key}
            value={values[field.key]}
            onChange={(e) => setValues({ ...values, [field.key]: e.target.value })}
            className="input"
          />
          {field.help && <span className="mt-1 block text-xs text-slate-500">{field.help}</span>}
        </label>
      ))}
      {state.error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{state.error}</p>}
      {state.ok && <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm font-medium text-emerald-700">Ayarlar kaydedildi.</p>}
      <button type="submit" disabled={pending} className="btn btn-dark w-full sm:w-auto">
        {pending ? "Kaydediliyor..." : "Kaydet"}
      </button>
    </form>
  );
}
