import React from "react";
import {
  Fingerprint,
  IndianRupee,
  BookX,
  Target,
  Lock,
  TrendingDown,
  XCircle,
  CheckCircle2,
  Scale,
} from "lucide-react";

const ISSUE_ICONS = {
  aadhaar: Fingerprint,
  device: IndianRupee,
  training: BookX,
  targets: Target,
  closure: Lock,
  loss: TrendingDown,
};

export default function IssuesAndContract({ lang, t }) {
  return (
    <>
      {/* Issues Section */}
      <section id="issues" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-widest text-red-700 sm:text-sm">
            {t.issues.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-950 sm:text-3xl lg:text-4xl">
            {t.issues.title}
          </h2>
          <p className={`mt-3 text-sm text-slate-600 sm:text-base ${lang === "ta" ? "tamil-text" : ""}`}>
            {t.issues.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.issues.cards.map((card) => {
            const Icon = ISSUE_ICONS[card.id] || Fingerprint;
            return (
              <article
                key={card.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-red-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700 group-hover:bg-red-700 group-hover:text-white transition">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-900">
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-slate-950">{card.title}</h3>
                  <p className={`mt-2.5 text-sm text-slate-600 ${lang === "ta" ? "tamil-text" : "leading-relaxed"}`}>
                    {card.desc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Contract Fact-Check Section */}
      <section id="contract" className="bg-slate-900 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-amber-400 sm:text-sm">
              <Scale className="h-4 w-4" />
              <span>{t.contract.eyebrow}</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
              {t.contract.title}
            </h2>
            <p className={`mt-3 text-sm text-slate-300 sm:text-base ${lang === "ta" ? "tamil-text" : ""}`}>
              {t.contract.subtitle}
            </p>
          </div>

          <div className="mt-10 space-y-4">
            <div className="hidden grid-cols-12 gap-4 px-5 text-xs font-extrabold uppercase tracking-wider text-slate-400 md:grid">
              <div className="col-span-5">{t.contract.headers.claim}</div>
              <div className="col-span-7">{t.contract.headers.reality}</div>
            </div>

            {t.contract.rows.map((row, index) => (
              <div
                key={index}
                className="grid gap-4 rounded-2xl border border-slate-700/80 bg-slate-800/70 p-5 md:grid-cols-12 md:items-start"
              >
                <div className="md:col-span-5 flex items-start gap-3">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-red-300 md:hidden">
                      {t.contract.headers.claim}
                    </p>
                    <p className={`text-sm font-semibold text-red-100 ${lang === "ta" ? "tamil-text" : ""}`}>
                      {row.claim}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-7 flex items-start gap-3 border-t border-slate-700 pt-4 md:border-t-0 md:border-l md:pl-5 md:pt-0">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 md:hidden">
                      {t.contract.headers.reality}
                    </p>
                    <p className={`text-sm text-slate-100 ${lang === "ta" ? "tamil-text" : "leading-relaxed"}`}>
                      {row.reality}
                    </p>
                    <span className="mt-2.5 inline-block rounded-md bg-amber-400/15 px-2.5 py-1 text-xs font-bold text-amber-300 border border-amber-400/30">
                      {row.clause}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
