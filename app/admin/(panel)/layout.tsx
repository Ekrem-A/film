import Link from "next/link";
import { Suspense } from "react";
import { AdminNav } from "@/components/admin/admin-nav";
import { signOut } from "@/lib/actions/auth";
import { requireAdmin } from "@/lib/auth";

async function Shell({ children }: { children: React.ReactNode }) {
  const { user } = await requireAdmin();

  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[240px_1fr]">
      <aside className="sticky top-0 z-20 bg-ink p-3 text-white lg:flex lg:h-dvh lg:flex-col lg:p-5">
        <div className="mb-3 flex items-center justify-between gap-3 lg:mb-6 lg:block">
          <p className="font-extrabold">Yönetim Paneli</p>
          <p className="truncate text-xs text-slate-400">{user.email}</p>
        </div>
        <AdminNav />
        <div className="mt-2 flex items-center gap-4 text-sm lg:mt-auto lg:flex-col lg:items-stretch lg:gap-2">
          <Link href="/" className="px-4 py-2 text-slate-300 hover:text-white">Siteyi görüntüle</Link>
          <form action={signOut}>
            <button type="submit" className="px-4 py-2 text-left text-slate-300 hover:text-white">Çıkış yap</button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 p-4 sm:p-8">{children}</main>
    </div>
  );
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="p-10 text-center text-slate-500">Yükleniyor...</p>}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
