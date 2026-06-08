import React, { useState } from "react";
import { JobOffer, CandidateProfile, Candidacy } from "../types";
import { Shield, Users, Layers, AlertTriangle, CheckCircle, Trash, Ban, ChartBar, Star, ShieldAlert, Sparkles, UserCheck } from "lucide-react";

interface AdminSpaceProps {
  offers: JobOffer[];
  candidacies: Candidacy[];
  onDeleteOffer: (id: string) => void;
  onDeleteCandidacy: (id: string) => void;
}

export default function AdminSpace({
  offers,
  candidacies,
  onDeleteOffer,
  onDeleteCandidacy
}: AdminSpaceProps) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "users" | "content">("dashboard");

  // Mock initial companies lists for admin overview
  const [partners, setPartners] = useState([
    { id: "p-1", name: "DevTech Solutions", email: "contact@devtech.org", domain: "Ingénierie Logicielle", dateJoin: "2025-11-12", status: "Actif" },
    { id: "p-2", name: "Studio Pixel", email: "hello@pixel.design", domain: "Design", dateJoin: "2026-01-10", status: "Actif" },
    { id: "p-3", name: "ScaleUp Digital", email: "growth@scaleup.io", domain: "Marketing", dateJoin: "2026-02-15", status: "Actif" },
    { id: "p-4", name: "CloudSphere", email: "admin@cloudsphere.net", domain: "Infrastructure Cloud", dateJoin: "2026-03-22", status: "Sous surveillance" }
  ]);

  // Mock candidates database for admin simulation
  const [users, setUsers] = useState([
    { id: "u-1", name: "Thomas Dubois", email: "thomas.dubois@mail.com", role: "Candidat", status: "Actif", job: "Dev Full Stack" },
    { id: "u-2", name: "Amélie Laurent", email: "amelie.laurent@design.fr", role: "Candidat", status: "Actif", job: "UI/UX Product Designer" },
    { id: "u-3", name: "Sarah Recruteur", email: "sarah.rh@talentlink.fr", role: "Recruteur", status: "Actif", company: "TalentLink Internal" },
    { id: "u-4", name: "Jean-Pierre Dupuyd", email: "jp.dupuyd@spam.com", role: "Candidat", status: "Suspendu", job: "Commercial" }
  ]);

  // Toggle user status
  const handleToggleUserStatus = (id: string) => {
    setUsers(users.map(u => {
      if (u.id === id) {
        const nextStatus = u.status === "Actif" ? "Suspendu" : "Actif";
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  // Toggle company status
  const handleTogglePartnerStatus = (id: string) => {
    setPartners(partners.map(p => {
      if (p.id === id) {
        const nextStatus = p.status === "Actif" ? "Suspendu" : "Actif";
        return { ...p, status: nextStatus };
      }
      return p;
    }));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Header Panel */}
      <div className="bg-slate-900 rounded-3xl p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-100 flex items-center gap-1.5">
              Console d'Administration TalentLink <span className="bg-amber-500 text-slate-950 text-[10px] uppercase font-black tracking-wider px-2 py-0.5 rounded-full">Root</span>
            </h2>
            <p className="text-xs text-slate-400">Modération du contenu, supervision de l'écosystème de recrutement et indicateurs globaux.</p>
          </div>
        </div>

        {/* Dashboard quick-tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === "dashboard" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            Vue d'ensemble Analy
          </button>
          <button
            onClick={() => setActiveTab("users")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === "users" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            Membres ({users.length})
          </button>
          <button
            onClick={() => setActiveTab("content")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === "content" ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            Modération Contenu
          </button>
        </div>
      </div>

      <div className="mt-8">
        
        {/* VIEW 1: CHRONO ANALYTICAL GRAPHS */}
        {activeTab === "dashboard" && (
          <div className="space-y-8 text-left">
            
            {/* Cards stats row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 h-10 w-10 bg-blue-50 rounded-bl-full pointer-events-none" />
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Offres Publiées</span>
                <span className="block text-3xl font-mono font-bold text-slate-900 mt-2">{offers.length}</span>
                <span className="text-[10px] text-green-600 font-semibold block mt-1">↑ +4 cette semaine</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 h-10 w-10 bg-indigo-50 rounded-bl-full pointer-events-none" />
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Candidatures Actives</span>
                <span className="block text-3xl font-mono font-bold text-slate-900 mt-2">{candidacies.length}</span>
                <span className="text-[10px] text-green-600 font-semibold block mt-1">↑ +8 % de taux de clic</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 h-10 w-10 bg-amber-50 rounded-bl-full pointer-events-none" />
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Entreprises</span>
                <span className="block text-3xl font-mono font-bold text-slate-900 mt-2">{partners.length}</span>
                <span className="text-[10px] text-slate-400 block mt-1">Établissements certifiés</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 h-10 w-10 bg-emerald-50 rounded-bl-full pointer-events-none" />
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Matching IA Moyen</span>
                <span className="block text-3xl font-mono font-bold text-slate-900 mt-2">91.4%</span>
                <span className="text-[10px] text-emerald-600 font-bold block mt-1 flex items-center gap-0.5">
                  <Star className="h-3 w-3 fill-current" /> Excellent match
                </span>
              </div>

            </div>

            {/* Custom SVG Visual Metrics Chart (Point 13 - Tableau analytique RH \& d3/recharts simulation) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 mb-2">
                  <ChartBar className="h-4 w-4 text-blue-500" /> Flux de Candidatures mensuel (2026)
                </h4>
                <p className="text-xs text-slate-400 mb-4">Volume total d'applications d'emploi reçues sur TalentLink</p>
                
                {/* SVG Beautiful Line and Area graph */}
                <svg viewBox="0 0 500 200" className="w-full h-48">
                  {/* Grid lines */}
                  <line x1="40" y1="30" x2="480" y2="30" stroke="#f1f5f9" strokeWidth="2" />
                  <line x1="40" y1="80" x2="480" y2="80" stroke="#f1f5f9" strokeWidth="2" />
                  <line x1="40" y1="130" x2="480" y2="130" stroke="#f1f5f9" strokeWidth="2" />
                  <line x1="40" y1="170" x2="480" y2="170" stroke="#cbd5e1" strokeWidth="2" />

                  {/* Gradient Area under line */}
                  <path
                    d="M 40,170 C 100,140 180,110 240,70 S 360,50 480,30 L 480,170 Z"
                    fill="url(#blueGrad)"
                    opacity="0.15"
                  />

                  {/* Dynamic Line */}
                  <path
                    d="M 40,170 C 100,140 180,110 240,70 S 360,50 480,30"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Highlight dots */}
                  <circle cx="240" cy="70" r="5" fill="#1e3a8a" stroke="#ffffff" strokeWidth="2" />
                  <circle cx="480" cy="30" r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />

                  {/* Text labels and months */}
                  <text x="35" y="185" fontSize="10" fill="#94a3b8" textAnchor="middle">Jan</text>
                  <text x="120" y="185" fontSize="10" fill="#94a3b8" textAnchor="middle">Fév</text>
                  <text x="210" y="185" fontSize="10" fill="#94a3b8" textAnchor="middle">Mar</text>
                  <text x="300" y="185" fontSize="10" fill="#94a3b8" textAnchor="middle">Avr</text>
                  <text x="390" y="185" fontSize="10" fill="#94a3b8" textAnchor="middle">Mai</text>
                  <text x="475" y="185" fontSize="10" fill="#94a3b8" textAnchor="middle">Juin</text>

                  {/* Value indicators */}
                  <text x="240" y="55" fontSize="10" fill="#1e293b" fontWeight="bold" textAnchor="middle">Matchs lancés</text>
                  <text x="480" y="15" fontSize="10" fill="#2563eb" fontWeight="bold" textAnchor="end">Sommet (+122)</text>

                  {/* Definitions */}
                  <defs>
                    <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" />
                      <stop offset="100%" stopColor="#ffffff" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Pie Distribution chart by Industry */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 mb-2">
                  <Layers className="h-4 w-4 text-indigo-500" /> Répartition par secteurs d'activité
                </h4>
                <p className="text-xs text-slate-400 mb-6">Proportion des offres d'emploi indexées par catégorie</p>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  {/* Simulating pie using interactive CSS circular stroke */}
                  <div className="relative h-32 w-32 shrink-0">
                    <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f1f5f9" strokeWidth="3.5" />
                      
                      {/* Segment 1: Software Development, 45% */}
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#2563eb" strokeWidth="3.5"
                              strokeDasharray="45 100" strokeDashoffset="0" />
                      
                      {/* Segment 2: Graphic Design, 30% */}
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#6366f1" strokeWidth="3.5"
                              strokeDasharray="30 100" strokeDashoffset="-45" />

                      {/* Segment 3: Marketing/Growth, 25% */}
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#eab308" strokeWidth="3.5"
                              strokeDasharray="25 100" strokeDashoffset="-75" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-lg font-mono font-black text-slate-800">5</span>
                      <span className="text-[9px] text-slate-400 font-bold uppercase">Secteurs</span>
                    </div>
                  </div>

                  <div className="space-y-2.5 w-full">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2 text-slate-600 font-medium">
                        <span className="h-2.5 w-2.5 rounded-full bg-blue-600" /> Dev Tech & Logiciel (45%)
                      </span>
                      <span className="font-mono text-slate-400">2 offres</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2 text-slate-600 font-medium">
                        <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" /> UI/UX Design (30%)
                      </span>
                      <span className="font-mono text-slate-400">1 offre</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2 text-slate-600 font-medium">
                        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" /> Growth & Com (25%)
                      </span>
                      <span className="font-mono text-slate-400">1 offre</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* VIEW 2: MANAGE REGISTERED USERS (Point 8) */}
        {activeTab === "users" && (
          <div className="space-y-6 text-left">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Gestion des Comptes Utilisateurs ({users.length})</h3>
                <p className="text-xs text-slate-500">Consultez, attribuez des rôles ou suspendez les comptes non conformes.</p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="min-w-full divide-y divide-slate-200 text-xs">
                <thead className="bg-slate-50 font-semibold text-slate-500 text-left">
                  <tr>
                    <th className="px-6 py-3 uppercase tracking-wider">Membre / Utilisateur</th>
                    <th className="px-6 py-3 uppercase tracking-wider">Adresse Email</th>
                    <th className="px-6 py-3 uppercase tracking-wider">Rôle Principal</th>
                    <th className="px-6 py-3 uppercase tracking-wider">État</th>
                    <th className="px-6 py-3 text-right uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/50">
                      <td className="px-6 py-4 font-bold text-slate-900 flex items-center gap-2.5">
                        <span className="text-base">🧑‍💻</span>
                        <div>
                          <span>{user.name}</span>
                          <span className="block text-[10px] text-slate-400 font-normal">{user.job || "Employé interne"}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500">{user.email}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold ${
                          user.role === "Recruteur" ? "bg-purple-100 text-purple-800" : "bg-blue-100 text-blue-800"
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold ${
                          user.status === "Actif" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button
                          onClick={() => handleToggleUserStatus(user.id)}
                          className={`rounded px-2.5 py-1 font-semibold transition ${
                            user.status === "Actif"
                              ? "bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
                              : "bg-green-50 text-green-600 hover:bg-green-600 hover:text-white"
                          }`}
                        >
                          {user.status === "Actif" ? "Suspendre" : "Activer"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Manage recruiting partner agencies (Point 8 - Gérer les entreprises) */}
            <div className="mt-8">
              <h3 className="font-bold text-slate-900 text-sm mb-3">Établissements & Recruteurs partenaires ({partners.length})</h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="min-w-full divide-y divide-slate-200 text-xs">
                  <thead className="bg-slate-50 font-semibold text-slate-500 text-left">
                    <tr>
                      <th className="px-6 py-3 uppercase tracking-wider">Entreprise</th>
                      <th className="px-6 py-3 uppercase tracking-wider">Contact Email</th>
                      <th className="px-6 py-3 uppercase tracking-wider">Secteur principal</th>
                      <th className="px-6 py-3 uppercase tracking-wider">Date d'adhésion</th>
                      <th className="px-6 py-3 uppercase tracking-wider">Statut</th>
                      <th className="px-6 py-3 text-right uppercase tracking-wider">Modération</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {partners.map((partner) => (
                      <tr key={partner.id} className="hover:bg-slate-50/50">
                        <td className="px-6 py-4 font-bold text-slate-900 flex items-center gap-2">
                          <span>🏢</span>
                          {partner.name}
                        </td>
                        <td className="px-6 py-4 text-slate-500">{partner.email}</td>
                        <td className="px-6 py-4 font-medium text-slate-700">{partner.domain}</td>
                        <td className="px-6 py-4 text-slate-500">{new Date(partner.dateJoin).toLocaleDateString("fr-FR")}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold ${
                            partner.status === "Actif" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                          }`}>
                            {partner.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleTogglePartnerStatus(partner.id)}
                            className="rounded bg-slate-100 px-2.5 py-1 text-slate-600 font-semibold hover:bg-slate-200 transition"
                          >
                            Changer statut
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* VIEW 3: GLOBAL RESOURCE MODERATION (Outils d'Admin sur offres & candidatures) */}
        {activeTab === "content" && (
          <div className="space-y-6 text-left">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Modération Globale du Hub</h3>
              <p className="text-xs text-slate-500">De cette console, supprimez les offres non valides ou désactivez les candidatures aberrantes.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Offers moderation */}
              <div className="space-y-3 bg-white p-6 rounded-2xl border border-slate-200">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5 text-blue-600">
                  📁 Liste des offres actives ({offers.length})
                </h4>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {offers.map((job) => (
                    <div key={job.id} className="rounded-lg border border-slate-100 p-3 hover:bg-slate-50 transition flex justify-between items-center">
                      <div className="min-w-0 flex-1">
                        <span className="font-bold text-slate-900 text-xs block truncate">{job.title}</span>
                        <span className="text-[10px] text-slate-400 block truncate">{job.company} • {job.location}</span>
                      </div>
                      <button
                        onClick={() => onDeleteOffer(job.id)}
                        className="rounded-full p-1.5 text-red-500 hover:bg-red-50 transition"
                        title="Désactiver/Supprimer du Hub"
                      >
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Candidacies moderation */}
              <div className="space-y-3 bg-white p-6 rounded-2xl border border-slate-200">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5 text-indigo-600">
                  📥 Candidatures en cours ({candidacies.length})
                </h4>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {candidacies.map((cand) => (
                    <div key={cand.id} className="rounded-lg border border-slate-100 p-3 hover:bg-slate-50 transition flex justify-between items-center">
                      <div className="min-w-0 flex-1">
                        <span className="font-bold text-slate-900 text-xs block truncate">{cand.candidateName}</span>
                        <span className="text-[10px] text-slate-400 block truncate">Poste : {cand.jobTitle} • Statut : {cand.status}</span>
                      </div>
                      <button
                        onClick={() => onDeleteCandidacy(cand.id)}
                        className="rounded-full p-1.5 text-red-500 hover:bg-red-50 transition"
                        title="Archiver/Effacer"
                      >
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
