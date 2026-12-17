import React from "react";
import { AlertTriangle, MessageCircle, FileText, ShieldCheck, ArrowRight } from "lucide-react";

export default function HeroSection({ lang, t }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-[#0f233c] to-slate-900 text-white"
    >
      <div className="pointer-events-none absolute inset-0 opacity-15">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-red-600 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-amber-500 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-400/40 bg-red-950/60 px-3.5 py-1.5 text-xs font-bold text-red-200 sm:text-sm">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{t.hero.badge}</span>
            </div>

            <h1
              className={`text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.2] ${
                lang === "ta" ? "tamil-text" : ""
              }`}
            >
              {t.hero.headline}
            </h1>

            <p
              className={`max-w-2xl text-sm text-slate-200 sm:text-base lg:text-lg ${
                lang === "ta" ? "tamil-text" : "leading-relaxed"
              }`}
            >
              {t.hero.subheadline}
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
              <a
                href="https://wa.me/919597951102"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-950/40 transition hover:bg-emerald-400 sm:text-base"
              >
                <MessageCircle className="h-5 w-5" />
                <span>{t.hero.primaryCta}</span>
              </a>

              <a
                href="#report"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-400/50 bg-amber-500/10 px-6 py-3.5 text-sm font-bold text-amber-200 transition hover:bg-amber-500/20 sm:text-base"
              >
                <FileText className="h-5 w-5" />
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-amber-400/30 bg-white/10 p-6 backdrop-blur-md shadow-2xl">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-950">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                    Tamil Nadu Free Legal Support
                  </span>
                  <h2 className="mt-1 text-lg font-extrabold text-white sm:text-xl">
                    {t.hero.advocatePledgeTitle}
                  </h2>
                </div>
              </div>

              <p
                className={`mt-4 text-sm text-slate-100 ${
                  lang === "ta" ? "tamil-text" : "leading-relaxed"
                }`}
              >
                {t.hero.advocatePledgeText}
              </p>

              <div className="mt-5 rounded-xl bg-slate-950/70 p-4 border border-slate-700/80">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      WhatsApp Helpline
                    </p>
                    <p className="text-2xl font-black tracking-wide text-emerald-400">
                      9597951102
                    </p>
                  </div>
                  <a
                    href="https://wa.me/919597951102"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:bg-emerald-400"
                  >
                    Chat Now
                  </a>
                </div>
                <p className="mt-2 text-xs text-slate-300">
                  {t.report.advocateName} • {t.report.advocateEnrol}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {t.hero.stats.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
            >
              <p className="text-xl font-black text-amber-400 sm:text-2xl">{item.value}</p>
              <p className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
