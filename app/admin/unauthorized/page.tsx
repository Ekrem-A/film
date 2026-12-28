import { Suspense } from "react";
import { signOut } from "@/lib/actions/auth";
import { createClient } from "@/lib/supabase/server";

async function AccountHelp() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const email = (user?.email ?? "eposta@adresiniz.com").replaceAll("'", "''");

  return (
    <>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>{user?.email ?? "Bu hesap"}</strong> yönetici olarak tanımlı değil. Supabase panelinde SQL Editor
        ekranını açın, önce <code>supabase/schema.sql</code> dosyasını, ardından aşağıdaki komutu çalıştırın.
      </p>
      <pre className="mt-4 overflow-x-auto rounded-xl bg-ink p-4 text-sm text-sky-200">
        {`insert into public.admin_users (user_id)\nselect id from auth.users where email = '${email}'\non conflict do nothing;`}
      </pre>
    </>
  );
}

export default function UnauthorizedPage() {
  return (
    <main className="grid min-h-dvh place-items-center p-5">
      <div className="card w-full max-w-lg p-7">
        <h1 className="text-2xl font-extrabold">Yetkiniz yok</h1>
        <Suspense fallback={<p className="mt-3 text-slate-500">Yükleniyor...</p>}>
          <AccountHelp />
        </Suspense>
        <div className="mt-6 flex flex-wrap gap-3">
          {/* Tam sayfa yenileme: yetki sunucuda yeniden kontrol edilsin */}
          <a href="/admin/dashboard" className="btn btn-dark">Tekrar dene</a>
          <form action={signOut}>
            <button type="submit" className="btn btn-outline">Çıkış yap</button>
          </form>
        </div>
      </div>
    </main>
  );
}
