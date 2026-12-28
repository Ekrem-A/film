import { MessageActions } from "@/components/admin/message-actions";
import { AdminHeading, DatabaseError } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import type { ContactMessage } from "@/lib/types";
import { formatDate, telHref, whatsappHref } from "@/lib/utils";

export default async function MessagesPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);
  const messages = (data ?? []) as ContactMessage[];

  return (
    <>
      <AdminHeading title="Mesajlar" text="İletişim formundan gelen talepler (son 200)." />
      {error && <DatabaseError message={error.message} />}
      {!error && !messages.length && <p className="card p-8 text-center text-slate-500">Henüz mesaj yok.</p>}
      <ul className="space-y-3">
        {messages.map((m) => (
          <li key={m.id} className={`card p-5 ${m.status === "new" ? "border-l-4 border-l-sky-500" : ""}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-bold">{m.name}</p>
              <p className="text-sm text-slate-500">{formatDate(m.created_at)}</p>
            </div>
            <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-sky-700">
              {m.phone && <a href={telHref(m.phone)}>{m.phone}</a>}
              {m.phone && <a href={whatsappHref(m.phone)} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
              {m.email && <a href={`mailto:${encodeURIComponent(m.email)}`} className="break-all">{m.email}</a>}
            </p>
            {m.service_interested && <p className="mt-2 text-sm text-slate-500">Hizmet: {m.service_interested}</p>}
            <p className="my-3 whitespace-pre-line break-words text-slate-700">{m.message}</p>
            <MessageActions id={m.id} responded={m.status === "responded"} />
          </li>
        ))}
      </ul>
    </>
  );
}
