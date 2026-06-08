import React, { useState } from "react";
import { JobOffer, CandidateProfile, Candidacy } from "../types";
import { Play, Save, Plus, Trash, Sparkles, Filter, FileText, CheckCircle, Clock, Check, X, Calendar, MessageSquare, AlertCircle, TrendingUp, RefreshCcw, Eye } from "lucide-react";

interface RHManagementProps {
  offers: JobOffer[];
  candidacies: Candidacy[];
  onAddOffer: (newOffer: JobOffer) => void;
  onUpdateOffer: (updatedOffer: JobOffer) => void;
  onDeleteOffer: (id: string) => void;
  onUpdateCandidacy: (updatedCandidacy: Candidacy) => void;
  onOpenDirectChat: (candidateId: string, candidateName: string) => void;
}

export default function RHManagement({
  offers,
  candidacies,
  onAddOffer,
  onUpdateOffer,
  onDeleteOffer,
  onUpdateCandidacy,
  onOpenDirectChat
}: RHManagementProps) {
  const [activeTab, setActiveTab] = useState<"offers" | "applications" | "create-offer">("offers");

  // Selected candidature for active review
  const [selectedCandidacy, setSelectedCandidacy] = useState<Candidacy | null>(candidacies[0] || null);

  // New job offer form state
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Ingénierie Logicielle");
  const [newCompany, setNewCompany] = useState("Ma Super Startup");
  const [newLogo, setNewLogo] = useState("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=200&auto=format&fit=crop");
  const [newLocation, setNewLocation] = useState("Paris");
  const [newExperience, setNewExperience] = useState<JobOffer["experience"]>("Tous niveaux");
  const [newContract, setNewContract] = useState<JobOffer["contractType"]>("CDI");
  const [newRemote, setNewRemote] = useState<JobOffer["isRemote"]>("Hybride");
  const [newSalaryMin, setNewSalaryMin] = useState(40000);
  const [newSalaryMax, setNewSalaryMax] = useState(55000);
  const [newDeadline, setNewDeadline] = useState("2026-07-31");
  const [newDescription, setNewDescription] = useState("");
  const [newRequirementsStr, setNewRequirementsStr] = useState("Autonomie, React, TypeScript, Motivation");

  // Filter keys for applications
  const [filterJobId, setFilterJobId] = useState<string>("");

  // AI Matching loading state
  const [isMatching, setIsMatching] = useState(false);

  // Scheduling state for candidates
  const [interviewDate, setInterviewDate] = useState("");
  const [interviewTime, setInterviewTime] = useState("");
  const [showScheduler, setShowScheduler] = useState(false);

  // Selected job for modification modal
  const [editJobOffer, setEditJobOffer] = useState<JobOffer | null>(null);

  // Handle new job submission
  const handleCreateOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDescription) {
      alert("Veuillez renseigner les champs principaux.");
      return;
    }

    const created: JobOffer = {
      id: "job-" + Date.now(),
      title: newTitle,
      company: newCompany,
      logo: newLogo,
      description: newDescription,
      requirements: newRequirementsStr.split(",").map(r => r.trim()).filter(r => r.length > 0),
      experience: newExperience,
      salaryMin: Number(newSalaryMin),
      salaryMax: Number(newSalaryMax),
      contractType: newContract,
      location: newLocation,
      isRemote: newRemote,
      deadline: newDeadline,
      isFeatured: false,
      isOpen: true,
      postedAt: new Date().toISOString().split("T")[0],
      category: newCategory
    };

    onAddOffer(created);
    alert("Offre d'emploi créée avec succès !");
    
    // Clear fields
    setNewTitle("");
    setNewDescription("");
    setActiveTab("offers");
  };

  // AI Matches (Point 11 - Algorithme de Matching IA entre profils et offres)
  const handleTriggerAIMatching = async (cand: Candidacy) => {
    const job = offers.find(o => o.id === cand.jobId);
    if (!job) return;

    setIsMatching(true);
    try {
      // Formulating a mock candidate profile to send, containing the candidate skills
      const mockCandidateObj = {
        name: cand.candidateName,
        jobTitle: cand.candidateJob,
        experienceYears: 4, // Simulated
        skills: ["React", "TypeScript", "Node.js", "Tailwind CSS", "Next.js", "Figma", "Design Systems"]
      };

      const res = await fetch("/api/gemini/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          job: job,
          candidate: mockCandidateObj
        })
      });

      const data = await res.json();
      
      const updated: Candidacy = {
        ...cand,
        aiScore: data.score,
        aiFeedback: data.feedback
      };

      onUpdateCandidacy(updated);
      setSelectedCandidacy(updated);
      alert(`Le matching IA de Gemini a calculé un score de pertinence : ${data.score}% !`);

    } catch (err) {
      console.error(err);
    } finally {
      setIsMatching(false);
    }
  };

  // Handle status step progression
  const handleUpdateStatus = (cvId: string, nextStatus: Candidacy["status"]) => {
    const target = candidacies.find(c => c.id === cvId);
    if (!target) return;

    const updated: Candidacy = {
      ...target,
      status: nextStatus
    };
    onUpdateCandidacy(updated);
    setSelectedCandidacy(updated);
  };

  // Save Recruiter internal private notes
  const handleSaveNotes = (cvId: string, notes: string) => {
    const target = candidacies.find(c => c.id === cvId);
    if (!target) return;

    onUpdateCandidacy({
      ...target,
      notes: notes
    });
    alert("Notes RH enregistrées !");
  };

  // Schedule Interview
  const handleScheduleInterviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCandidacy || !interviewDate) return;

    const notesMsg = `Entretien planifié le ${new Date(interviewDate).toLocaleDateString("fr-FR")} à ${interviewTime || "14h00"}.`;
    onUpdateCandidacy({
      ...selectedCandidacy,
      status: "Entretien",
      notes: notesMsg
    });
    
    alert(`Entretien planifié avec succès ! Le candidat a reçu une notification.`);
    setShowScheduler(false);
  };

  // Apply changes to editJobOffer
  const handleSaveEditedJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editJobOffer) return;
    onUpdateOffer(editJobOffer);
    alert("Offre d'emploi modifiée de manière durable !");
    setEditJobOffer(null);
  };

  const filteredCandidacies = candidacies.filter(c => {
    return filterJobId === "" || c.jobId === filterJobId;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Banner / Navigation Tabs */}
      <div className="flex border-b border-slate-200 overflow-x-auto gap-4">
        <button
          onClick={() => setActiveTab("offers")}
          className={`pb-4 px-1 text-sm font-semibold transition whitespace-nowrap ${
            activeTab === "offers"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          📁 Gérer les offres ({offers.length})
        </button>
        <button
          onClick={() => setActiveTab("applications")}
          className={`pb-4 px-1 text-sm font-semibold transition whitespace-nowrap ${
            activeTab === "applications"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          📥 Candidatures Reçues ({candidacies.length})
        </button>
        <button
          onClick={() => setActiveTab("create-offer")}
          className={`pb-4 px-1 text-sm font-bold text-blue-600 transition whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === "create-offer" ? "border-b-2 border-blue-600" : ""
          }`}
        >
          <Plus className="h-4 w-4" /> Publier une offre
        </button>
      </div>

      <div className="mt-8">
        
        {/* TAB 1: MANAGE JOB DISCLOSURES (Point 2) */}
        {activeTab === "offers" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-lg border border-slate-200 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">Tableau de gestion des opportunités</h3>
                <p className="text-xs text-slate-500">Mettez en vedette vos opportunités pour doubler leur visibilité.</p>
              </div>
              <button
                onClick={() => setActiveTab("create-offer")}
                className="rounded-lg bg-blue-600 py-1.5 px-3 text-xs font-bold text-white hover:bg-blue-500 transition"
              >
                + Ajouter une offre
              </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
              <table className="min-w-full divide-y divide-slate-200 text-xs">
                <thead className="bg-slate-50 font-semibold text-slate-500 uppercase tracking-wider text-left">
                  <tr>
                    <th className="px-6 py-3">Offre / Métier</th>
                    <th className="px-6 py-3">Type</th>
                    <th className="px-6 py-3">Candidats</th>
                    <th className="px-6 py-3">Date limite</th>
                    <th className="px-6 py-3">Glow/Vedette</th>
                    <th className="px-6 py-3">Disponibilité</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  {offers.map((job) => {
                    const applicantsCount = candidacies.filter(c => c.jobId === job.id).length;
                    return (
                      <tr key={job.id} className="hover:bg-slate-50/50">
                        <td className="px-6 py-4 flex items-center gap-3">
                          <img src={job.logo} alt="" className="h-8 w-8 rounded-lg object-cover" />
                          <div>
                            <span className="font-bold text-slate-900">{job.title}</span>
                            <span className="block text-[10px] text-slate-400 font-semibold">{job.company} • {job.location}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-semibold text-slate-600">{job.contractType}</td>
                        <td className="px-6 py-4 font-mono font-bold">
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-slate-700">
                            {applicantsCount} postulant(s)
                          </span>
                        </td>
                        <td className="px-6 py-4 text-slate-500">{new Date(job.deadline).toLocaleDateString("fr-FR")}</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => onUpdateOffer({ ...job, isFeatured: !job.isFeatured })}
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold transition flex items-center gap-0.5 ${
                              job.isFeatured
                                ? "bg-amber-100 text-amber-800 border border-amber-200"
                                : "bg-slate-100 text-slate-400 hover:bg-slate-200"
                            }`}
                          >
                            <Sparkles className="h-3 w-3" />
                            {job.isFeatured ? "Vedette active" : "Activer"}
                          </button>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => onUpdateOffer({ ...job, isOpen: !job.isOpen })}
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              job.isOpen
                                ? "bg-emerald-50 text-emerald-600 ring-1 ring-emerald-600/20"
                                : "bg-red-50 text-red-500 ring-1 ring-red-500/20"
                            }`}
                          >
                            {job.isOpen ? "Ouverte" : "Suspendue / Fermée"}
                          </button>
                        </td>
                        <td className="px-6 py-4 text-right space-x-1.5 whitespace-nowrap">
                          {/* Modifier */}
                          <button
                            onClick={() => setEditJobOffer(job)}
                            className="rounded bg-slate-100 px-2.5 py-1 text-slate-600 font-bold hover:bg-blue-600 hover:text-white transition"
                          >
                            Éditer
                          </button>
                          {/* Supprimer */}
                          <button
                            onClick={() => {
                              if (confirm("Êtes-vous sûr de vouloir supprimer cette offre ? Cette action est irréversible.")) {
                                onDeleteOffer(job.id);
                              }
                            }}
                            className="rounded bg-red-50 px-2.5 py-1 text-red-600 font-bold hover:bg-red-600 hover:text-white transition"
                          >
                            Supprimer
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: APPLICATIONS RECEIVED & DETAILED AI REVIEW */}
        {activeTab === "applications" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            
            {/* Left list (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                <span className="font-bold text-slate-900 text-xs flex items-center gap-1">
                  <Filter className="h-3.5 w-3.5 text-blue-500" /> Filtrer par annonce
                </span>
                <select
                  value={filterJobId}
                  onChange={(e) => setFilterJobId(e.target.value)}
                  className="rounded border border-slate-200 bg-slate-50 text-xs p-1 outline-none text-slate-800"
                >
                  <option value="">Toutes les annonces</option>
                  {offers.map(o => (
                    <option key={o.id} value={o.id}>{o.title}</option>
                  ))}
                </select>
              </div>

              {filteredCandidacies.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-400 text-xs">
                  Aucun candidat n'a postulé correspondant à ce critère.
                </div>
              ) : (
                filteredCandidacies.map((cand) => {
                  const isSelected = selectedCandidacy?.id === cand.id;
                  return (
                    <div
                      key={cand.id}
                      onClick={() => setSelectedCandidacy(cand)}
                      className={`rounded-xl border p-4 cursor-pointer transition bg-white flex gap-3 hover:shadow-sm ${
                        isSelected ? "border-blue-600 ring-2 ring-blue-50/50" : "border-slate-200"
                      }`}
                    >
                      <img src={cand.candidatePhoto} alt="" className="h-10 w-10 rounded-full object-cover border" />
                      <div className="flex-1 min-w-0 text-left">
                        <div className="flex justify-between items-start gap-1">
                          <h4 className="font-extrabold text-slate-900 text-xs truncate">{cand.candidateName}</h4>
                          <span className="text-[9px] text-slate-400 whitespace-nowrap">
                            {new Date(cand.appliedAt).toLocaleDateString("fr-FR")}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 truncate">{cand.candidateJob}</p>
                        <p className="text-[11px] font-bold text-blue-600 mt-1 truncate">{cand.jobTitle}</p>
                        
                        <div className="mt-3 flex items-center justify-between text-[10px]">
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700 font-semibold uppercase">{cand.status}</span>
                          {cand.aiScore && (
                            <span className="font-mono text-violet-700 bg-violet-50 px-1.5 py-0.5 rounded font-black">
                              Match IA : {cand.aiScore}%
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Right details panel (7 cols) with AI matching tool */}
            <div className="lg:col-span-7">
              {selectedCandidacy ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6 text-left">
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-5 gap-3">
                    <div className="flex items-center gap-3">
                      <img src={selectedCandidacy.candidatePhoto} alt="" className="h-14 w-14 rounded-full object-cover border-2 border-slate-100" />
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">{selectedCandidacy.candidateName}</h3>
                        <p className="text-xs text-blue-600 font-bold">{selectedCandidacy.candidateJob}</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => onOpenDirectChat(selectedCandidacy.candidateId, selectedCandidacy.candidateName)}
                        className="rounded-lg bg-slate-100 p-2 text-slate-700 hover:bg-slate-200 transition flex items-center gap-1 text-xs font-semibold"
                        title="Envoyer un message"
                      >
                        <MessageSquare className="h-4 w-4" /> Message
                      </button>

                      <button
                        onClick={() => setShowScheduler(true)}
                        className="rounded-lg bg-blue-600 py-2 px-3 text-xs font-semibold text-white hover:bg-blue-500 transition flex items-center gap-1"
                      >
                        <Calendar className="h-4 w-4" /> Programmer entretien
                      </button>
                    </div>
                  </div>

                  {/* Statut candidate progression bar */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Suivi d'avancement de la candidature</h4>
                    <div className="flex flex-wrap gap-2">
                      {["Envoyée", "Analyse", "Entretien", "Acceptée", "Refusée"].map((st) => {
                        const isCurrent = selectedCandidacy.status === st;
                        return (
                          <button
                            key={st}
                            onClick={() => handleUpdateStatus(selectedCandidacy.id, st as any)}
                            className={`rounded-lg py-1.5 px-3 text-xs font-bold transition ${
                              isCurrent
                                ? "bg-slate-950 text-white shadow-sm"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                          >
                            {st}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* CV representation / Download simulation */}
                  <div className="rounded-xl border border-slate-200 p-4 bg-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="h-5 w-5 text-red-500" />
                      <div className="text-xs">
                        <span className="font-bold text-slate-900 block">{selectedCandidacy.cvName}</span>
                        <span className="text-slate-500 block text-[10px]">Document validé et certifié conforme</span>
                      </div>
                    </div>
                    <button
                      onClick={() => alert(`Téléchargement simulé de : ${selectedCandidacy.cvName}`)}
                      className="text-xs font-bold text-blue-600 hover:underline"
                    >
                      Télécharger le CV
                    </button>
                  </div>

                  {/* ARTIFICIAL INTELLIGENCE MATCHING SECTION (Point 11 \& matching IA) */}
                  <div className="rounded-xl border border-violet-200 bg-gradient-to-r from-violet-50/70 to-white p-5 space-y-3 relative overflow-hidden">
                    <div className="absolute top-0 right-0 h-10 w-10 bg-violet-600/5 rounded-bl-full" />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-violet-700 font-bold text-xs flex items-center gap-1 font-mono uppercase tracking-wider">
                        <Sparkles className="h-4 w-4 animate-pulse" /> Algorithme de Matching IA Gemini
                      </span>
                      
                      <button
                        onClick={() => handleTriggerAIMatching(selectedCandidacy)}
                        disabled={isMatching}
                        className="rounded-lg bg-violet-600 py-1.5 px-3 text-xs font-bold text-white hover:bg-violet-700 transition flex items-center gap-1 active:scale-95 shadow-sm"
                      >
                        {isMatching ? (
                          <>
                            <span className="h-3 w-3 animate-spin rounded-full border border-white border-t-transparent"></span>
                            Analyse en cours...
                          </>
                        ) : (
                          <>
                            <RefreshCcw className="h-3.5 w-3.5" /> Recalculer Match
                          </>
                        )}
                      </button>
                    </div>

                    {selectedCandidacy.aiScore ? (
                      <div className="space-y-3">
                        <div className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-full bg-violet-100 flex items-center justify-center text-violet-700 font-black text-sm border-2 border-violet-200">
                            {selectedCandidacy.aiScore}%
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-800">Pertinence calculée par l'IA</span>
                            <span className="block text-[11px] text-slate-500">Adéquation optimale avec les prérequis techniques</span>
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 italic bg-white p-3 rounded-lg border border-violet-100 leading-relaxed font-sans">
                          "{selectedCandidacy.aiFeedback}"
                        </p>
                      </div>
                    ) : (
                      <div className="text-center py-4 bg-white/50 rounded-lg border border-dashed border-violet-200">
                        <p className="text-xs text-slate-500">
                          Aucun score calculé pour l'instant pour ce profil.
                        </p>
                        <button
                          onClick={() => handleTriggerAIMatching(selectedCandidacy!)}
                          className="mt-2 text-xs font-bold text-violet-600 hover:underline"
                        >
                          Lancer l'analyse IA maintenant
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Private Recruiter notes */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-900 uppercase">Commentaires internes & Décisions RH</label>
                    <textarea
                      id={`notes-${selectedCandidacy.id}`}
                      defaultValue={selectedCandidacy.notes || ""}
                      placeholder="Saisissez des notes sur le candidat, ses points forts en entretien, ses prétentions salariales..."
                      rows={3}
                      className="w-full rounded-xl border border-slate-200 p-3 text-xs outline-none focus:border-blue-500 text-slate-800 bg-slate-50/50"
                    />
                    <button
                      onClick={() => {
                        const area = document.getElementById(`notes-${selectedCandidacy.id}`) as HTMLTextAreaElement;
                        if (area) handleSaveNotes(selectedCandidacy.id, area.value);
                      }}
                      className="rounded bg-slate-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-700 transition"
                    >
                      Enregistrer mes notes RH
                    </button>
                  </div>

                </div>
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-slate-400">
                  Sélectionnez un profil candidat sur la gauche pour commencer l'étude.
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 3: CREATE NEW OPPORTUNITY FORM (Point 2 \& 3) */}
        {activeTab === "create-offer" && (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl max-w-3xl mx-auto text-left">
            <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-1.5">
              <span>📄</span> Publier une nouvelle opportunité
            </h3>

            <form onSubmit={handleCreateOfferSubmit} className="mt-6 space-y-4">
              
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Titre du poste</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Ex: Développeur React"
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Catégorie</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs bg-white text-slate-800 outline-none"
                  >
                    <option value="Ingénierie Logicielle">Ingénierie Logicielle</option>
                    <option value="Design & Produit">Design & Produit</option>
                    <option value="Product & Marketing">Product & Marketing</option>
                    <option value="Infrastructure & Sec">Infrastructure & Sec</option>
                    <option value="Communication & Redac">Communication & Redac</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Entreprise</label>
                  <input
                    type="text"
                    required
                    value={newCompany}
                    onChange={(e) => setNewCompany(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Localisation (Ville)</label>
                  <input
                    type="text"
                    required
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="Ex: Paris"
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Date limite de dépôt</label>
                  <input
                    type="date"
                    required
                    value={newDeadline}
                    onChange={(e) => setNewDeadline(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Niveau d'expérience</label>
                  <select
                    value={newExperience}
                    onChange={(e) => setNewExperience(e.target.value as any)}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs bg-white text-slate-800 outline-none"
                  >
                    <option value="Junior">Junior (0-2 ans)</option>
                    <option value="Intermédiaire">Intermédiaire (2-5 ans)</option>
                    <option value="Senior">Senior (5+ ans)</option>
                    <option value="Tous niveaux">Tous niveaux</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Type de contrat</label>
                  <select
                    value={newContract}
                    onChange={(e) => setNewContract(e.target.value as any)}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs bg-white text-slate-800 outline-none"
                  >
                    <option value="CDI">CDI</option>
                    <option value="CDD">CDD</option>
                    <option value="Stage">Stage</option>
                    <option value="Freelance">Freelance</option>
                    <option value="Alternance">Alternance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Format de Télétravail</label>
                  <select
                    value={newRemote}
                    onChange={(e) => setNewRemote(e.target.value as any)}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs bg-white text-slate-800 outline-none"
                  >
                    <option value="Présentiel">Présentiel</option>
                    <option value="Hybride">Hybride</option>
                    <option value="Télétravail">Télétravail total</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Salaire minimum annuel brut (€)</label>
                  <input
                    type="number"
                    value={newSalaryMin}
                    onChange={(e) => setNewSalaryMin(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Salaire maximum annuel brut (€)</label>
                  <input
                    type="number"
                    value={newSalaryMax}
                    onChange={(e) => setNewSalaryMax(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">
                  Compétences exigées (séparées par une virgule)
                </label>
                <input
                  type="text"
                  required
                  value={newRequirementsStr}
                  onChange={(e) => setNewRequirementsStr(e.target.value)}
                  placeholder="React, CSS, SQL, Docker"
                  className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Description détaillée de l'offre</label>
                <textarea
                  required
                  rows={4}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Indiquez les objectifs du poste, le contexte d'innovation, les technologies utilisées..."
                  className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 py-3 text-xs font-bold text-white hover:bg-blue-500 transition shadow-sm"
              >
                Confirmer l'enregistrement et publier l'offre
              </button>

            </form>
          </div>
        )}

      </div>

      {/* PLANIFICATION ENTRETIEN MODAL popup */}
      {showScheduler && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 shadow-2xl relative text-left">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1">
              <Calendar className="h-4 w-4 text-blue-600" /> Planifier un entretien de recrutement
            </h4>
            <p className="text-xs text-slate-500 mt-1">Candidat : {selectedCandidacy?.candidateName}</p>

            <form onSubmit={handleScheduleInterviewSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Date</label>
                <input
                  type="date"
                  required
                  value={interviewDate}
                  onChange={(e) => setInterviewDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Heure de rendez-vous</label>
                <input
                  type="time"
                  required
                  value={interviewTime}
                  onChange={(e) => setInterviewTime(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex gap-2 justify-end border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => setShowScheduler(false)}
                  className="rounded px-3 py-1.5 text-xs text-slate-500 hover:bg-slate-100"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded bg-blue-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-505"
                >
                  Confirmer le rendez-vous
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDITING EXSTING JOB */}
      {editJobOffer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl relative text-left max-h-[85vh] overflow-y-auto">
            <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-1.5">
              <span>✏️</span> Modifier l'offre : {editJobOffer.title}
            </h3>

            <form onSubmit={handleSaveEditedJob} className="mt-4 space-y-3 font-sans">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Titre de l'annonce</label>
                <input
                  type="text"
                  required
                  value={editJobOffer.title}
                  onChange={(e) => setEditJobOffer({ ...editJobOffer, title: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Entreprise</label>
                  <input
                    type="text"
                    required
                    value={editJobOffer.company}
                    onChange={(e) => setEditJobOffer({ ...editJobOffer, company: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Localisation</label>
                  <input
                    type="text"
                    required
                    value={editJobOffer.location}
                    onChange={(e) => setEditJobOffer({ ...editJobOffer, location: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Mission et objectifs bruts</label>
                <textarea
                  required
                  rows={4}
                  value={editJobOffer.description}
                  onChange={(e) => setEditJobOffer({ ...editJobOffer, description: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 p-2.5 text-xs text-slate-800 outline-none"
                />
              </div>

              <div className="flex gap-2 justify-end pt-3">
                <button
                  type="button"
                  onClick={() => setEditJobOffer(null)}
                  className="rounded px-4 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100"
                >
                  Fermer sans enregistrer
                </button>
                <button
                  type="submit"
                  className="rounded bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-500"
                >
                  Enregistrer les modifications
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
