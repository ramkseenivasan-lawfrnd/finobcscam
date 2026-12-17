import React, { useState } from "react";
import { MessageCircle, Copy, Check, Printer, Scale, Phone, Mail, MapPin } from "lucide-react";
import { TN_DISTRICTS } from "../data/content";

export default function LegalAidForm({ lang, t }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    districtIdx: 0,
    koCode: "",
    amount: "30000",
    notes: "",
    selectedIssues: [0, 1, 2],
  });
  const [copied, setCopied] = useState(false);

  const selectedDistrict =
    lang === "ta"
      ? TN_DISTRICTS[form.districtIdx]?.ta || TN_DISTRICTS[0].ta
      : TN_DISTRICTS[form.districtIdx]?.en || TN_DISTRICTS[0].en;

  const toggleIssue = (idx) => {
    setForm((prev) => {
      const exists = prev.selectedIssues.includes(idx);
      return {
        ...prev,
        selectedIssues: exists
          ? prev.selectedIssues.filter((i) => i !== idx)
          : [...prev.selectedIssues, idx],
      };
    });
  };

  const buildCaseSummary = () => {
    const pickedIssues = form.selectedIssues
      .map((i) => `- ${t.report.issueOptions[i]}`)
      .join("\n");

    if (lang === "ta") {
      return [
        "*Fino – Indian Bank BC பாதிப்பு – இலவச சட்ட உதவி கோரிக்கை*",
        `பெயர்: ${form.name || "(குறிப்பிடவில்லை)"}`,
        `தொடர்பு எண்: ${form.phone || "(குறிப்பிடவில்லை)"}`,
        `மாவட்டம்: ${selectedDistrict}`,
        `KO Code / BC ID: ${form.koCode || "இல்லை / குறிப்பிடவில்லை"}`,
        `செலுத்திய தொகை: ₹${form.amount || "30000"}`,
        "",
        "*சந்தித்த பிரச்சனைகள்:*",
        pickedIssues || "- குறிப்பிடவில்லை",
        "",
        `கூடுதல் விவரம்: ${form.notes || "இல்லை"}`,
      ].join("\n");
    }

    return [
      "*Fino – Indian Bank BC Grievance – Free Legal Aid Request*",
      `Name: ${form.name || "(Not provided)"}`,
      `Phone: ${form.phone || "(Not provided)"}`,
      `District: ${selectedDistrict}`,
      `KO Code / BC ID: ${form.koCode || "N/A"}`,
      `Amount Paid: ₹${form.amount || "30000"}`,
      "",
      "*Issues Faced:*",
      pickedIssues || "- Not specified",
      "",
      `Details: ${form.notes || "None"}`,
    ].join("\n");
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    const message = encodeURIComponent(buildCaseSummary());
    window.open(`https://wa.me/919597951102?text=${message}`, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildCaseSummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="report" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-extrabold uppercase tracking-widest text-red-700 sm:text-sm">
          {t.report.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-950 sm:text-3xl lg:text-4xl">
          {t.report.title}
        </h2>
        <p className={`mt-3 text-sm text-slate-600 sm:text-base ${lang === "ta" ? "tamil-text" : ""}`}>
          {t.report.subtitle}
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleSendWhatsApp}
          className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 space-y-5"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 sm:text-sm">
                {t.report.fields.name}
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={t.report.fields.namePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 sm:text-sm">
                {t.report.fields.phone}
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder={t.report.fields.phonePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 sm:text-sm">
                {t.report.fields.district}
              </label>
              <select
                value={form.districtIdx}
                onChange={(e) => setForm({ ...form, districtIdx: Number(e.target.value) })}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              >
                {TN_DISTRICTS.map((d, i) => (
                  <option key={i} value={i}>
                    {lang === "ta" ? d.ta : d.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 sm:text-sm">
                {t.report.fields.koCode}
              </label>
              <input
                type="text"
                value={form.koCode}
                onChange={(e) => setForm({ ...form, koCode: e.target.value })}
                placeholder={t.report.fields.koCodePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 sm:text-sm">
                {t.report.fields.amount}
              </label>
              <input
                type="number"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                placeholder={t.report.fields.amountPlaceholder}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-slate-700 sm:text-sm">{t.report.issuesLabel}</p>
            <div className="mt-2.5 grid gap-2">
              {t.report.issueOptions.map((option, idx) => {
                const active = form.selectedIssues.includes(idx);
                return (
                  <label
                    key={idx}
                    className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium cursor-pointer transition sm:text-sm ${
                      active
                        ? "border-red-300 bg-red-50/70 text-slate-950"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() => toggleIssue(idx)}
                      className="h-4 w-4 accent-red-700"
                    />
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 sm:text-sm">
              {t.report.fields.notes}
            </label>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder={t.report.fields.notesPlaceholder}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap no-print">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-700 cursor-pointer"
            >
              <MessageCircle className="h-5 w-5" />
              <span>{t.report.submitWhatsapp}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 text-sm font-bold text-slate-800 hover:bg-slate-200 cursor-pointer"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? t.report.copied : t.report.copyBrief}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>{t.report.printChecklist}</span>
            </button>
          </div>
        </form>

        {/* Advocate Contact Card */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="rounded-2xl bg-slate-950 p-6 text-white shadow-lg sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-slate-950">
                <Scale className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  {t.report.advocateRole}
                </p>
                <h3 className="text-lg font-extrabold">{t.report.advocateCardTitle}</h3>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-slate-800 pt-5 text-sm">
              <p className="text-base font-extrabold text-white">{t.report.advocateName}</p>
              <p className="text-xs font-semibold text-amber-300">{t.report.advocateEnrol}</p>

              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{t.report.advocateOffice}</span>
              </div>

              <div className="flex items-center gap-2.5 text-emerald-300 font-bold">
                <MessageCircle className="h-4 w-4 shrink-0" />
                <a
                  href="https://wa.me/919597951102"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {t.report.whatsappDirect}
                </a>
              </div>

              <div className="flex items-center gap-2.5 text-slate-200">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <a href="tel:+919080078998" className="hover:underline">
                  {t.report.advocatePhone}
                </a>
              </div>

              <div className="flex items-center gap-2.5 text-slate-200">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <a href="mailto:advgnanaprasath@gmail.com" className="hover:underline break-all">
                  {t.report.advocateEmail}
                </a>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-emerald-500/40 bg-emerald-950/50 p-4 text-xs font-bold text-emerald-200 sm:text-sm">
              {t.report.freeNote}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
