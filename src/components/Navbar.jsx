import React, { useState } from "react";
import { Scale, MessageCircle, Menu, X, Languages } from "lucide-react";

export default function Navbar({ lang, setLang, t }) {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "#issues", label: t.nav.issues },
    { href: "#contract", label: t.nav.contract },
    { href: "#evidence", label: t.nav.evidence },
    { href: "#laws", label: t.nav.laws },
    { href: "#report", label: t.nav.report },
    { href: "#faq", label: t.nav.faq },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-amber-400 shadow-sm">
            <Scale className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-extrabold tracking-tight text-slate-950 sm:text-sm xl:text-base">
              {t.brand.title}
            </p>
            <p className="hidden truncate text-[11px] font-medium text-slate-500 sm:block">
              {t.brand.subtitle}
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-3.5 xl:gap-5 lg:flex shrink-0">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-xs font-semibold text-slate-600 transition hover:text-red-700 xl:text-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setLang(lang === "ta" ? "en" : "ta")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1.5 text-xs font-bold text-slate-800 transition hover:border-slate-400 hover:bg-slate-200 cursor-pointer sm:px-3 sm:text-sm"
            aria-label="Switch language"
          >
            <Languages className="h-4 w-4 text-amber-600" />
            <span>{lang === "ta" ? "English" : "தமிழ்"}</span>
          </button>

          <a
            href="https://wa.me/919597951102"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 sm:inline-flex sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>9597951102</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
