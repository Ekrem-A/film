"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/lib/actions/contact";
import { Icon } from "../icons";

const initialState: ContactState = { status: "idle", message: "" };

export function ContactForm({ services }: { services: string[] }) {
  const [state, action, pending] = useActionState(sendMessage, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="card animate-rise p-8 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-100 text-emerald-600">
          <Icon name="check" className="size-8" />
        </span>
        <p className="mt-4 text-lg font-semibold">{state.message}</p>
      </div>
    );
  }

  const values = state.values ?? {};

  return (
    <form action={action} className="card space-y-4 p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="label">Ad Soyad *</span>
          <input name="name" required autoComplete="name" defaultValue={values.name} className="input" />
        </label>
        <label>
          <span className="label">Telefon *</span>
          <input name="phone" type="tel" required autoComplete="tel" defaultValue={values.phone} className="input" />
        </label>
      </div>
      <label className="block">
        <span className="label">E-posta</span>
        <input name="email" type="email" autoComplete="email" defaultValue={values.email} className="input" />
      </label>
      <label className="block">
        <span className="label">İlgilendiğiniz hizmet</span>
        <select name="service" defaultValue={values.service_interested ?? ""} key={values.service_interested} className="input">
          <option value="">Seçiniz</option>
          {services.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="label">Mesajınız *</span>
        <textarea name="message" required rows={5} defaultValue={values.message} placeholder="Yaklaşık ölçüler, cam sayısı, semt..." className="input" />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {state.status === "error" && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{state.message}</p>
      )}
      <button type="submit" disabled={pending} className="btn btn-primary w-full">
        {pending ? "Gönderiliyor..." : "Gönder"}
      </button>
    </form>
  );
}
