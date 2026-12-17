import React, { useState } from "react";
import { Gavel, ZoomIn, X, CalendarClock, CheckSquare, Square, FileCheck2 } from "lucide-react";

export default function EvidenceAndLaws({ lang, t }) {
  const [activeImg, setActiveImg] = useState(null);
  const [checkedItems, setCheckedItems] = useState({});

  const toggleItem = (idx) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <>
      {/* Evidence Gallery & Case Timeline */}
      <section id="evidence" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-widest text-red-700 sm:text-sm">
            {t.evidence.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-950 sm:text-3xl lg:text-4xl">
            {t.evidence.title}
          </h2>
          <p className={`mt-3 text-sm text-slate-600 sm:text-base ${lang === "ta" ? "tamil-text" : ""}`}>
            {t.evidence.subtitle}
          </p>
        </div>

        {/* Visual Gallery */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.evidence.gallery.map((item, idx) => (
            <div
              key={idx}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveImg(item)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 opacity-0 transition group-hover:bg-slate-950/35 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-slate-900 shadow">
                    <ZoomIn className="h-4 w-4" />
                    {lang === "ta" ? "பெரிதாகப் பார்க்க" : "View Full Image"}
                  </span>
                </div>
              </button>
              <div className="p-5 flex-1">
                <h3 className="text-base font-extrabold text-slate-950">{item.title}</h3>
                <p className={`mt-1.5 text-xs text-slate-600 sm:text-sm ${lang === "ta" ? "tamil-text" : ""}`}>
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2.5">
            <CalendarClock className="h-5 w-5 text-amber-600" />
            <h3 className="text-lg font-extrabold text-slate-950 sm:text-xl">
              {t.evidence.timelineTitle}
            </h3>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {t.evidence.timeline.map((step, idx) => (
              <div
                key={idx}
                className="relative rounded-xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <span className="inline-block rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                  {step.date}
                </span>
                <h4 className="mt-3 text-sm font-extrabold text-slate-950">{step.title}</h4>
                <p className={`mt-2 text-xs text-slate-600 ${lang === "ta" ? "tamil-text" : "leading-relaxed"}`}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveImg(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveImg(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-slate-950/80 p-2 text-white hover:bg-slate-900 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={activeImg.src}
              alt={activeImg.title}
              className="max-h-[75vh] w-full object-contain bg-slate-900"
            />
            <div className="p-4 bg-white">
              <h4 className="font-extrabold text-slate-950">{activeImg.title}</h4>
              <p className="mt-1 text-sm text-slate-600">{activeImg.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* Indian Laws & Interactive Proof Checklist */}
      <section id="laws" className="bg-amber-50/60 border-y border-amber-200/70 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-amber-800 sm:text-sm">
              <Gavel className="h-4 w-4" />
              <span>{t.laws.eyebrow}</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-950 sm:text-3xl lg:text-4xl">
              {t.laws.title}
            </h2>
            <p className={`mt-3 text-sm text-slate-700 sm:text-base ${lang === "ta" ? "tamil-text" : ""}`}>
              {t.laws.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {t.laws.cards.map((law, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-amber-200/90 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-extrabold text-slate-950">{law.act}</h3>
                <p className="mt-1 text-xs font-bold text-red-700 sm:text-sm">{law.section}</p>
                <p className={`mt-3 text-sm text-slate-700 ${lang === "ta" ? "tamil-text" : "leading-relaxed"}`}>
                  {law.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Proof Readiness Checklist */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                  {t.checklist.eyebrow}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-slate-950">
                  {t.checklist.title}
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-extrabold text-emerald-800 border border-emerald-200">
                <FileCheck2 className="h-4 w-4" />
                <span>
                  {completedCount} / {t.checklist.items.length}{" "}
                  {lang === "ta" ? "தயார்" : "Ready"}
                </span>
              </div>
            </div>

            <div className="mt-5 grid gap-3">
              {t.checklist.items.map((item, idx) => {
                const checked = !!checkedItems[idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleItem(idx)}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition cursor-pointer ${
                      checked
                        ? "border-emerald-300 bg-emerald-50/70 text-slate-900"
                        : "border-slate-200 bg-slate-50/60 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <Square className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                    )}
                    <span className={`text-sm font-medium ${checked ? "line-through opacity-80" : ""}`}>
                      {item}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
