// Yarısı filmin arkasında kalan güneş: sıcak ışık camdan serin geçer.
// Şekil değişirse app/icon.svg, favicon.ico, apple-icon.png ve public/logo.png da güncellenmeli.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M40 0H15A15 15 0 0 0 0 15v34a15 15 0 0 0 15 15h9Z" fill="#e0f2fe" />
      <path d="M40 0h9a15 15 0 0 1 15 15v34a15 15 0 0 1-15 15H24Z" fill="#12436f" />
      <path d="M36.1 15.5a17 17 0 0 0-8.2 33Z" fill="#fbbf24" />
      <path d="M36.1 15.5a17 17 0 0 1-8.2 33Z" fill="#38bdf8" />
      <path d="M40 0 24 64" stroke="#fff" strokeWidth="3" />
    </svg>
  );
}

export function Logo({ siteName }: { siteName: string }) {
  const words = siteName.trim().split(/\s+/);
  const last = words.length > 1 ? words.pop() : "";
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <span className="sheen shrink-0 rounded-[10px]">
        <LogoMark className="block size-10" />
      </span>
      <span className="min-w-0">
        {/* Satır yüksekliği dar olursa truncate, Ö ve İ noktalarını keser. */}
        <span className="block truncate text-[17px] font-extrabold leading-tight tracking-tight text-white">{words.join(" ")}</span>
        {last && (
          <span className="block truncate text-[10px] font-semibold uppercase leading-[1.6] tracking-[0.32em] text-sky-300">{last}</span>
        )}
      </span>
    </span>
  );
}
