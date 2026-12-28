import Link from "next/link";
import { AdminHeading, DatabaseError } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";

export default async function DashboardPage() {
  const { supabase } = await requireAdmin();
  const count = (table: string) => supabase.from(table).select("*", { count: "exact", head: true });

  const [newMessages, services, portfolio, posts, recent] = await Promise.all([
    count("contact_messages").eq("status", "new"),
    count("services"),
    count("portfolio_items"),
    count("blog_posts"),
    supabase.from("contact_messages").select("id,name,phone,message").order("created_at", { ascending: false }).limit(5),
  ]);

  const cards = [
    { label: "Yeni mesaj", value: newMessages.count, href: "/admin/messages" },
    { label: "Hizmet", value: services.count, href: "/admin/services" },
    { label: "Çalışma", value: portfolio.count, href: "/admin/portfolio" },
    { label: "Blog yazısı", value: posts.count, href: "/admin/blog" },
  ];

  return (
    <>
      <AdminHeading title="Özet" />
      {recent.error && <DatabaseError message={recent.error.message} />}
      <ul className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {cards.map((card) => (
          <li key={card.label}>
            <Link href={card.href} className="card block p-5 transition hover:-translate-y-0.5 hover:shadow-md">
              <p className="text-3xl font-extrabold tabular-nums">{card.value ?? "-"}</p>
              <p className="text-sm font-medium text-slate-500">{card.label}</p>
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mb-3 mt-8 text-lg font-bold">Son mesajlar</h2>
      {recent.data?.length ? (
        <ul className="card divide-y divide-slate-100">
          {recent.data.map((m) => (
            <li key={m.id} className="p-4">
              <p className="font-semibold">{m.name} <span className="font-normal text-slate-500">· {m.phone}</span></p>
              <p className="line-clamp-2 text-sm text-slate-600">{m.message}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="card p-6 text-center text-slate-500">Henüz mesaj yok.</p>
      )}
    </>
  );
}
