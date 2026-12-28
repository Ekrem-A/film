"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin/dashboard", label: "Özet" },
  { href: "/admin/messages", label: "Mesajlar" },
  { href: "/admin/services", label: "Hizmetler" },
  { href: "/admin/portfolio", label: "Çalışmalar" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/settings", label: "Ayarlar" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Yönetim menüsü" className="flex gap-1 overflow-x-auto [scrollbar-width:none] lg:flex-col">
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={pathname === link.href ? "page" : undefined}
          className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
            pathname === link.href ? "bg-sky-400 text-ink" : "text-slate-300 hover:bg-white/10 hover:text-white"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
