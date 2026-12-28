"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { telHref } from "@/lib/utils";
import { Icon } from "../icons";

function Links({ active, mobile, onNavigate }: { active: string; mobile?: boolean; onNavigate?: () => void }) {
  return NAV_LINKS.map((link) => {
    const current = link.href === "/" ? active === "/" : active.startsWith(link.href);
    return (
      <Link
        key={link.href}
        href={link.href}
        onClick={onNavigate}
        aria-current={current ? "page" : undefined}
        className={
          mobile
            ? `rounded-xl px-4 py-3 text-lg font-semibold ${current ? "bg-sky-400 text-ink" : "text-slate-100 hover:bg-white/10"}`
            : `rounded-full px-3 py-2 text-sm font-medium transition ${current ? "bg-white/15 text-white" : "text-slate-300 hover:text-white"}`
        }
      >
        {link.label}
      </Link>
    );
  });
}

function ActiveLinks(props: { mobile?: boolean; onNavigate?: () => void }) {
  return <Links active={usePathname()} {...props} />;
}

export function Header({ siteName, phone }: { siteName: string; phone: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/90 text-white backdrop-blur-lg">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Link href="/" onClick={close} className="flex min-w-0 items-center gap-2.5 font-bold">
          <span className="sheen grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-cyan-200 text-ink">
            <Icon name="sun" />
          </span>
          <span className="truncate">{siteName}</span>
        </Link>

        <nav aria-label="Ana menü" className="hidden items-center gap-0.5 lg:flex">
          <Suspense fallback={<Links active="" />}>
            <ActiveLinks />
          </Suspense>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {phone ? (
            <a href={telHref(phone)} className="btn btn-primary hidden min-h-10 px-4 text-sm sm:inline-flex">
              <Icon name="phone" className="size-4" /> {phone}
            </a>
          ) : (
            <Link href="/contact" className="btn btn-primary hidden min-h-10 px-4 text-sm sm:inline-flex">
              Teklif Al
            </Link>
          )}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            className="grid size-11 place-items-center rounded-xl border border-white/20 lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="size-6" />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobil menü"
          className="absolute inset-x-0 top-full flex max-h-[calc(100dvh-4rem)] animate-rise flex-col gap-1 overflow-y-auto border-b border-white/10 bg-ink p-4 shadow-2xl lg:hidden"
        >
          <Suspense fallback={<Links active="" mobile onNavigate={close} />}>
            <ActiveLinks mobile onNavigate={close} />
          </Suspense>
        </nav>
      )}
    </header>
  );
}
