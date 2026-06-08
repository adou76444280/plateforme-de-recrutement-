import React from "react";
import { Sparkles, Search, Layers, FileSpreadsheet, CheckCircle, TrendingUp, Users, Building } from "lucide-react";

interface HeroProps {
  stats: {
    offersCount: number;
    companiesCount: number;
    candidatesCount: number;
  };
}

export default function Hero({ stats }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-slate-900 pt-16 pb-12 text-white">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-900 to-slate-900 pointer-events-none" />
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/10 to-transparent pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge promotionnel */}
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-400 ring-1 ring-blue-500/20 backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          <span>Plateforme Dopée à l'IA Générative Gemini 3.5</span>
        </div>

        {/* Titre Principal */}
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-slate-100">
          Trouvez l'emploi idéal avec <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">TalentLink</span>
        </h1>

        {/* Sous-titre */}
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
          La plateforme moderne de mise en relation intelligente entre recruteurs exigeants et talents d'exception. Postulez en un clic et comparez votre profil grâce à notre IA de matching.
        </p>

        {/* Zone de recherche élégante intégrée au Hero */}
        <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-slate-700/50 bg-slate-800/80 p-4 shadow-2xl backdrop-blur-md">
          <div className="flex flex-col gap-3 md:flex-row items-center">
            
            {/* Search inputs placeholders to guide user interactively */}
            <div className="flex flex-1 items-center gap-2 rounded-xl bg-slate-900/60 px-4 py-3 ring-1 ring-slate-700/30">
              <Search className="h-5 w-5 text-slate-400" />
              <input
                type="text"
                disabled
                placeholder="Indiquez un métier, une compétence brute... (Ex: React, Figma)"
                className="w-full bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-500"
              />
            </div>
            
            <div className="flex w-full md:w-60 items-center gap-2 rounded-xl bg-slate-900/60 px-4 py-3 ring-1 ring-slate-700/30">
              <span className="text-slate-400">📍</span>
              <input
                type="text"
                disabled
                placeholder="Ville ou Télétravail..."
                className="w-full bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-500"
              />
            </div>

            <button
              onClick={() => {
                const element = document.getElementById("job-listing-section");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="w-full md:w-auto rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold transition hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95"
            >
              Rechercher complet
            </button>
          </div>

          {/* Catégories Populaires */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
            <span className="font-semibold text-slate-300">Catégories d'avenir :</span>
            <button
              onClick={() => {
                const element = document.getElementById("job-listing-section");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full bg-slate-700/30 px-3 py-1 ring-1 ring-slate-700/50 transition hover:bg-slate-700/60"
            >
              💻 Tech & Dev
            </button>
            <button
              onClick={() => {
                const element = document.getElementById("job-listing-section");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full bg-slate-700/30 px-3 py-1 ring-1 ring-slate-700/50 transition hover:bg-slate-700/60"
            >
              🎨 UI/UX Design
            </button>
            <button
              onClick={() => {
                const element = document.getElementById("job-listing-section");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full bg-slate-700/30 px-3 py-1 ring-1 ring-slate-700/50 transition hover:bg-slate-700/60"
            >
              🚀 Growth Marketing
            </button>
          </div>
        </div>

        {/* Grille des statistiques clés (Demandée au point 1) */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3">
          
          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm transition relative group overflow-hidden hover:border-blue-500/30">
            <div className="absolute top-0 right-0 h-12 w-12 bg-blue-600/5 rounded-bl-full pointer-events-none" />
            <TrendingUp className="h-6 w-6 text-blue-400 mb-2" />
            <span className="text-3xl font-extrabold text-white tracking-tight">
              {stats.offersCount}
            </span>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">
              Offres d'emploi actives
            </span>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm transition relative group overflow-hidden hover:border-indigo-500/30">
            <div className="absolute top-0 right-0 h-12 w-12 bg-indigo-600/5 rounded-bl-full pointer-events-none" />
            <Building className="h-6 w-6 text-indigo-400 mb-2" />
            <span className="text-3xl font-extrabold text-white tracking-tight">
              {stats.companiesCount}
            </span>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">
              Entreprises partenaires
            </span>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm transition relative group overflow-hidden hover:border-emerald-500/30">
            <div className="absolute top-0 right-0 h-12 w-12 bg-emerald-600/5 rounded-bl-full pointer-events-none" />
            <Users className="h-6 w-6 text-emerald-400 mb-2" />
            <span className="text-3xl font-extrabold text-white tracking-tight">
              {stats.candidatesCount}
            </span>
            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider mt-1">
              Candidats connectés
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
