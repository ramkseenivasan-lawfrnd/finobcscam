import React, { useState } from "react";
import { ChevronDown, MessageCircle, Scale } from "lucide-react";

export default function FaqAndFooter({ lang, t }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <>
      <section id="faq" className="bg-slate-100 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-widest text-red-700 sm:text-sm">
              {t.faq.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-950 sm:text-3xl">
              {t.faq.title}
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-extrabold text-slate-950 sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4">
                      <p
                        className={`text-sm text-slate-600 ${
                          lang === "ta" ? "tamil-text" : "leading-relaxed"
                        }`}
                      >
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 py-10 text-slate-400 pb-24 sm:pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3 max-w-2xl">
            <Scale className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <p className="text-xs leading-relaxed text-slate-400">{t.footer.disclaimer}</p>
          </div>
          <p className="text-xs font-bold text-slate-200 shrink-0">{t.footer.contact}</p>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-2.5 backdrop-blur-md shadow-2xl sm:hidden no-print">
        <div className="grid grid-cols-2 gap-2">
          <a
            href="https://wa.me/919597951102"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-extrabold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp 9597951102</span>
          </a>
          <a
            href="#report"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-950 py-2.5 text-xs font-extrabold text-amber-300"
          >
            <Scale className="h-4 w-4" />
            <span>{t.nav.report}</span>
          </a>
        </div>
      </div>
    </>
  );
}
