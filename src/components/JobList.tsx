import React, { useState } from "react";
import { JobOffer, CandidateProfile } from "../types";
import { Search, MapPin, Briefcase, DollarSign, Clock, Sparkles, Heart, FileText, Check, Send, AlertCircle, Eye, Share2, ArrowRight } from "lucide-react";

interface JobListProps {
  offers: JobOffer[];
  candidateProfile: CandidateProfile;
  onApply: (jobId: string, cvName: string, coverLetterName?: string) => void;
  onToggleSaved: (jobId: string) => void;
  savedJobs: string[];
  alreadyAppliedJobIds: string[];
}

export default function JobList({
  offers,
  candidateProfile,
  onApply,
  onToggleSaved,
  savedJobs,
  alreadyAppliedJobIds
}: JobListProps) {
  // Advanced filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [contractFilter, setContractFilter] = useState("");
  const [experienceFilter, setExperienceFilter] = useState("");
  const [remoteFilter, setRemoteFilter] = useState("");
  const [minSalary, setMinSalary] = useState<number>(0);

  // Selected job for detailed sidebar drawer
  const [selectedJob, setSelectedJob] = useState<JobOffer | null>(offers[0] || null);

  // Application modal state
  const [showApplyModal, setShowApplyModal] = useState<JobOffer | null>(null);
  const [customCVName, setCustomCVName] = useState(candidateProfile.cvName || "CV_Thomas_Dubois.pdf");
  const [customLetterName, setCustomLetterName] = useState(candidateProfile.coverLetterName || "Lettre_Motivation_Thomas.pdf");
  const [isApplying, setIsApplying] = useState(false);
  const [successApplyMsg, setSuccessApplyMsg] = useState(false);

  // Filter logic
  const filteredOffers = offers.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCity = cityFilter === "" || job.location.toLowerCase().includes(cityFilter.toLowerCase());
    const matchesContract = contractFilter === "" || job.contractType === contractFilter;
    const matchesExperience = experienceFilter === "" || job.experience === experienceFilter;
    const matchesRemote = remoteFilter === "" || job.isRemote === remoteFilter;
    const matchesSalary = minSalary === 0 || job.salaryMax >= minSalary;

    return matchesSearch && matchesCity && matchesContract && matchesExperience && matchesRemote && matchesSalary;
  });

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showApplyModal) return;

    setIsApplying(true);
    // Simulate slight file-upload processing latency
    setTimeout(() => {
      onApply(showApplyModal.id, customCVName, customLetterName);
      setIsApplying(false);
      setSuccessApplyMsg(true);
      setTimeout(() => {
        setSuccessApplyMsg(false);
        setShowApplyModal(null);
      }, 2500);
    }, 1200);
  };

  return (
    <section id="job-listing-section" className="py-12 bg-[#F8FAFC] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner Section Header */}
        <div className="md:flex md:items-end md:justify-between border-b border-slate-250/80 pb-5">
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl font-sans">
              Explorer les offres disponibles
            </h2>
            <p className="mt-2 text-sm text-slate-500 font-sans leading-relaxed">
              Découvrez des offres d'emploi qualifiées postées par des recruteurs réels en France. Utilisez nos filtres avancés pour trier instantanément vos futurs parcours.
            </p>
          </div>
          <div className="mt-3 flex gap-2 md:mt-0 font-mono text-xs text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200/80 shadow-sm self-start">
            <span>{filteredOffers.length} offre(s) affichée(s)</span>
          </div>
        </div>

        {/* Filters Panel & Grid Layout */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Left Column: Filters (3 cols on large screen) */}
          <div className="lg:col-span-3 space-y-6 bg-white p-5 rounded-lg border border-slate-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.05)] h-fit">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="font-bold text-slate-900 text-xs uppercase tracking-wider">Filtres de recherche</span>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setCityFilter("");
                  setContractFilter("");
                  setExperienceFilter("");
                  setRemoteFilter("");
                  setMinSalary(0);
                }}
                className="text-xs text-blue-600 hover:underline font-medium"
              >
                Réinitialiser
              </button>
            </div>

            {/* Keyword search input */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Recherche</label>
              <div className="relative rounded-lg shadow-sm">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Métier, stack ou mot-clé..."
                  className="w-full rounded-lg border border-slate-200 py-2 pl-3 pr-8 text-xs focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-800 outline-none"
                />
                <Search className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
              </div>
            </div>

            {/* City filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">📍 Ville / Région</label>
              <input
                type="text"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                placeholder="Ex: Paris, Lyon, Bordeaux..."
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs focus:border-blue-500 text-slate-800 outline-none"
              />
            </div>

            {/* Contract type dropdown */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">📄 Type de contrat</label>
              <select
                value={contractFilter}
                onChange={(e) => setContractFilter(e.target.value)}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs bg-white text-slate-800 outline-none"
              >
                <option value="">Tous les types</option>
                <option value="CDI">CDI (Contrat Indéterminé)</option>
                <option value="CDD">CDD</option>
                <option value="Stage">Stage</option>
                <option value="Freelance">Freelance / Indépendant</option>
                <option value="Alternance">Alternance</option>
              </select>
            </div>

            {/* Experience requirement */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">📈 Expérience requise</label>
              <select
                value={experienceFilter}
                onChange={(e) => setExperienceFilter(e.target.value)}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs bg-white text-slate-800 outline-none"
              >
                <option value="">Tous les niveaux</option>
                <option value="Junior">Junior (0-2 ans)</option>
                <option value="Intermédiaire">Intermédiaire (2-5 ans)</option>
                <option value="Senior">Senior (5+ ans)</option>
              </select>
            </div>

            {/* Remote eligibility */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">🏡 Format de travail</label>
              <select
                value={remoteFilter}
                onChange={(e) => setRemoteFilter(e.target.value)}
                className="w-full rounded-lg border border-slate-200 py-2 px-3 text-xs bg-white text-slate-800 outline-none"
              >
                <option value="">Tous les formats</option>
                <option value="Télétravail">Télétravail de chez soi</option>
                <option value="Hybride">Hybride (Télétravail & Bureau)</option>
                <option value="Présentiel">Présentiel sur Site</option>
              </select>
            </div>

            {/* Min Salary slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">💰 Salaire minimum</label>
                <span className="text-xs font-mono font-bold text-blue-600">
                  {minSalary ? `${(minSalary / 1000).toFixed(0)}k €` : "Indifférent"}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="90000"
                step="5000"
                value={minSalary}
                onChange={(e) => setMinSalary(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>0k €</span>
                <span>45k €</span>
                <span>90k €</span>
              </div>
            </div>

          </div>

          {/* Middle Column: Offers list (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {filteredOffers.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <AlertCircle className="mx-auto h-10 w-10 text-slate-300" />
                <h3 className="mt-4 text-sm font-bold text-slate-900">Aucune offre ne correspond</h3>
                <p className="mt-2 text-xs text-slate-500">
                  Essayez d'élargir vos filtres ou de modifier votre terme de recherche.
                </p>
              </div>
            ) : (
              filteredOffers.map((job) => {
                const isSelected = selectedJob?.id === job.id;
                const isApplied = alreadyAppliedJobIds.includes(job.id);
                const isSaved = savedJobs.includes(job.id);

                return (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className={`relative rounded-lg border bg-white p-5 cursor-pointer transition-all hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)] ${
                      isSelected
                        ? "border-blue-600 ring-2 ring-blue-500/10"
                        : "border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.02)]"
                    }`}
                  >
                    {/* Featured label glow */}
                    {job.isFeatured && (
                      <span className="absolute top-3 right-3 flex items-center gap-0.5 rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-600 ring-1 ring-indigo-500/20">
                        <Sparkles className="h-2.5 w-2.5" /> Une
                      </span>
                    )}

                    <div className="flex items-start gap-4">
                      {/* Company Logo representation */}
                      <img
                        src={job.logo}
                        alt={job.company}
                        className="h-12 w-12 rounded-xl object-cover border border-slate-100"
                        referrerPolicy="no-referrer"
                      />

                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                          {job.category}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 mt-0.5 truncate pr-8">
                          {job.title}
                        </h3>
                        <p className="text-xs font-semibold text-slate-700 mt-0.5">
                          {job.company}
                        </p>

                        {/* Location, Salary, Remote and Contract Metadata labels */}
                        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-slate-400" />
                            {job.location}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-slate-300" />
                          <span className="flex items-center gap-1 font-semibold text-slate-700">
                            {job.contractType}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-slate-300" />
                          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600 font-medium">
                            {job.isRemote}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-400">
                      <span>Postulée le : {new Date(job.postedAt).toLocaleDateString("fr-FR")}</span>
                      
                      <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                        {/* Bookmark Button */}
                        <button
                          onClick={() => onToggleSaved(job.id)}
                          title="Sauvegarder l'offre"
                          className={`rounded-full p-1.5 border transition ${
                            isSaved
                              ? "bg-red-50 border-red-200 text-red-500"
                              : "border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          <Heart className="h-3.5 w-3.5 fill-current" />
                        </button>
                        
                        {/* Indicator Checkmark */}
                        {isApplied && (
                          <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-600">
                            <Check className="h-3.5 w-3.5" /> Déjà postulé
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Column: Detailed panel for the selected Job (4 cols) */}
          <div className="lg:col-span-4">
            {selectedJob ? (
              <div className="sticky top-20 rounded-lg border border-slate-200 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)] space-y-6">
                <div>
                  <div className="flex items-center justify-between">
                    <img
                      src={selectedJob.logo}
                      alt={selectedJob.company}
                      className="h-16 w-16 rounded-xl object-cover border border-slate-100"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Share Button simulation */}
                    <button
                      onClick={() => alert("Lien de l'offre d'emploi copié dans le presse-papier !")}
                      className="rounded-full p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition"
                      title="Partager"
                    >
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 mt-4">
                    {selectedJob.title}
                  </h3>
                  <p className="text-sm font-bold text-blue-600 mt-1">
                    {selectedJob.company}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {selectedJob.location} ({selectedJob.isRemote})
                    </span>
                    <span className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-50">
                      <Clock className="h-3.5 w-3.5" />
                      {selectedJob.contractType}
                    </span>
                    <span className="flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      <DollarSign className="h-3.5 w-3.5" />
                      {(selectedJob.salaryMin / 1000).toFixed(0)}k - {(selectedJob.salaryMax / 1000).toFixed(0)}k € / an
                    </span>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Mission & Contexte</h4>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {selectedJob.description}
                  </p>
                </div>

                {/* Technical Skills and Profile Requirements */}
                <div className="border-t border-slate-100 pt-4">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Prérequis conseillés</h4>
                  <ul className="mt-2 space-y-2">
                    {selectedJob.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Apply Actions */}
                <div className="border-t border-slate-100 pt-5 flex items-center justify-between gap-3">
                  <div className="text-left">
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase">Date limite</span>
                    <span className="text-xs font-bold text-red-500">
                      {new Date(selectedJob.deadline).toLocaleDateString("fr-FR", { year: "numeric", month: "short", day: "numeric" })}
                    </span>
                  </div>

                  {alreadyAppliedJobIds.includes(selectedJob.id) ? (
                    <button
                      disabled
                      className="flex-1 rounded-xl bg-slate-100 px-4 py-2.5 text-center text-xs font-bold text-slate-400 flex items-center justify-center gap-1.5"
                    >
                      <Check className="h-4 w-4 text-emerald-600" /> Candidature envoyée
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowApplyModal(selectedJob)}
                      className="flex-1 rounded-xl bg-blue-600 px-4 py-2.5 text-center text-xs font-bold text-white transition hover:bg-blue-500 hover:shadow-lg active:scale-95 text-nowrap flex items-center justify-center gap-1.5"
                    >
                      Postuler en 1 clic <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-slate-400">
                Sélectionnez une offre pour voir le détail de la mission.
              </div>
            )}
          </div>

        </div>

      </div>

      {/* QUICK APPLY MODAL WINDOW */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-2xl relative">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-1.5">
              <FileText className="h-5 w-5 text-blue-600" />
              Postuler : {showApplyModal.title}
            </h3>
            <p className="text-xs text-slate-500 mt-1">Contexte : {showApplyModal.company} ({showApplyModal.location})</p>

            {successApplyMsg ? (
              <div className="my-8 text-center py-6 space-y-3">
                <div className="mx-auto h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 animate-bounce">
                  <Check className="h-6 w-6" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">Candidature transmise avec succès !</h4>
                <p className="text-xs text-slate-500">Le recruteur a été notifié de votre intérêt de premier rang.</p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="mt-4 space-y-4">
                
                {/* CV Simulated File selection */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    Sélectionnez votre CV (.pdf)
                  </label>
                  <div className="rounded-lg border border-dashed border-slate-300 p-4 transition bg-slate-50 hover:bg-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 text-red-600 bg-red-50 flex items-center justify-center rounded-lg font-bold">
                        PDF
                      </div>
                      <div className="flex-1 min-w-0">
                        <input
                          type="text"
                          value={customCVName}
                          onChange={(e) => setCustomCVName(e.target.value)}
                          className="w-full bg-transparent border-b border-slate-200 text-xs font-medium text-slate-800 outline-none focus:border-blue-500"
                        />
                        <p className="text-[10px] text-slate-400 mt-1">Nom du CV à envoyer (Saisie libre pour simuler)</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Motivation Letter Simulated File selection */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    Ajouter une Lettre de motivation (Optionnelle)
                  </label>
                  <div className="rounded-lg border border-slate-200 p-3 bg-white">
                    <div className="flex items-center gap-2">
                      <span className="text-slate-400 text-xs">📝</span>
                      <input
                        type="text"
                        value={customLetterName}
                        onChange={(e) => setCustomLetterName(e.target.value)}
                        placeholder="Ex: Lettre_De_Motivation.pdf (optionnel)"
                        className="w-full bg-transparent border-none text-xs text-slate-800 focus:outline-none placeholder:text-slate-400"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-blue-50 p-3 text-slate-600 text-xs flex gap-2">
                  <span className="shrink-0">💡</span>
                  <p>Votre profil de compétences configuré dans <strong>l'Espace Candidat</strong> sera automatiquement analysé par l'IA lors de cette candidature.</p>
                </div>

                {/* Modal actions */}
                <div className="border-t border-slate-100 pt-4 flex gap-3 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowApplyModal(null)}
                    className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    disabled={isApplying}
                    className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-bold text-white transition hover:bg-blue-500 flex items-center gap-1.5"
                  >
                    {isApplying ? (
                      <>
                        <span className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                        Traitement en cours...
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" /> Confirmer ma candidature
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
