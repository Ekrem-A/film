export function AdminHeading({ title, text }: { title: string; text?: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-extrabold">{title}</h1>
      {text && <p className="mt-1 text-slate-600">{text}</p>}
    </div>
  );
}

export function DatabaseError({ message }: { message: string }) {
  return (
    <div role="alert" className="mb-4 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-900">
      <p className="font-semibold">Veritabanı okunamadı.</p>
      <p className="mt-1 text-sm">
        Supabase SQL Editor ekranında <code>supabase/schema.sql</code> dosyasını çalıştırdığınızdan emin olun. Ayrıntı: {message}
      </p>
    </div>
  );
}
