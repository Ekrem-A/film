"use client";

import { useActionState, useState } from "react";
import { signIn } from "@/lib/actions/auth";

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, { error: "" });
  const [email, setEmail] = useState("");

  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block">
        <span className="label">E-posta</span>
        <input name="email" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
      </label>
      <label className="block">
        <span className="label">Şifre</span>
        <input name="password" type="password" required autoComplete="current-password" className="input" />
      </label>
      {state.error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{state.error}</p>}
      <button type="submit" disabled={pending} className="btn btn-dark w-full">
        {pending ? "Giriş yapılıyor..." : "Giriş yap"}
      </button>
    </form>
  );
}
