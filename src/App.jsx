import React, { useState, useEffect } from "react";
import { CONTENT } from "./data/content";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import IssuesAndContract from "./components/IssuesAndContract";
import EvidenceAndLaws from "./components/EvidenceAndLaws";
import LegalAidForm from "./components/LegalAidForm";
import FaqAndFooter from "./components/FaqAndFooter";

export default function App() {
  const [lang, setLang] = useState("ta");
  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar lang={lang} setLang={setLang} t={t} />
      <main className="flex-1">
        <HeroSection lang={lang} t={t} />
        <IssuesAndContract lang={lang} t={t} />
        <EvidenceAndLaws lang={lang} t={t} />
        <LegalAidForm lang={lang} t={t} />
      </main>
      <FaqAndFooter lang={lang} t={t} />
    </div>
  );
}
