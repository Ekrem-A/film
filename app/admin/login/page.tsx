import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = { title: "Yönetici Girişi" };

export default function LoginPage() {
  return (
    <main className="relative isolate grid min-h-dvh place-items-center overflow-hidden bg-ink p-5">
      <div className="hero-grid absolute inset-0 -z-10" />
      <div className="absolute -top-20 right-0 -z-10 size-96 animate-drift rounded-full bg-sky-500/30 blur-3xl" />
      <div className="card w-full max-w-sm animate-rise p-7">
        <p className="eyebrow">Yönetim paneli</p>
        <h1 className="mt-2 text-2xl font-extrabold">Yönetici girişi</h1>
        <LoginForm />
        <Link href="/" className="mt-5 block text-center text-sm font-medium text-slate-500 hover:text-slate-800">
          Siteye dön
        </Link>
      </div>
    </main>
  );
}
