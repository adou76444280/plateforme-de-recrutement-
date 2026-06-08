import React, { useState } from "react";
import { CandidateProfile, Candidacy, JobOffer } from "../types";
import { FileText, Save, Plus, Trash, Sparkles, Star, Heart, Clock, Loader2, RefreshCw, Layers, MapPin, Eye, ExternalLink } from "lucide-react";

interface CandidateSpaceProps {
  profile: CandidateProfile;
  onUpdateProfile: (updated: CandidateProfile) => void;
  candidacies: Candidacy[];
  offers: JobOffer[];
  onToggleSaved: (jobId: string) => void;
}

export default function CandidateSpace({
  profile,
  onUpdateProfile,
  candidacies,
  offers,
  onToggleSaved
}: CandidateSpaceProps) {
  const [activeTab, setActiveTab] = useState<"profile" | "candidacies" | "favorites" | "ai-helper">("profile");

  // Local state for candidate general info
  const [name, setName] = useState(profile.name);
  const [jobTitle, setJobTitle] = useState(profile.jobTitle);
  const [photo, setPhoto] = useState(profile.photo);
  const [experienceYears, setExperienceYears] = useState(profile.experienceYears);
  const [email, setEmail] = useState(profile.contact.email);
  const [phone, setPhone] = useState(profile.contact.phone);
  const [whatsapp, setWhatsapp] = useState(profile.contact.whatsapp || "");
  const [linkedin, setLinkedin] = useState(profile.contact.linkedin || "");
  const [portfolio, setPortfolio] = useState(profile.portfolioUrl || "");

  // Local state for experiences
  const [experiences, setExperiences] = useState(profile.experiences);
  const [newExpRole, setNewExpRole] = useState("");
  const [newExpCompany, setNewExpCompany] = useState("");
  const [newExpDuration, setNewExpDuration] = useState("");
  const [newExpDesc, setNewExpDesc] = useState("");

  // Local state for education
  const [education, setEducation] = useState(profile.education);
  const [newEduDiploma, setNewEduDiploma] = useState("");
  const [newEduSchool, setNewEduSchool] = useState("");
  const [newEduYear, setNewEduYear] = useState("");

  // Local state for skill chips
  const [skillsStr, setSkillsStr] = useState(profile.skills.join(", "));

  // Gemini AI CV optimizer state
  const [rawExperienceInput, setRawExperienceInput] = useState("");
  const [aiGeneratedCV, setAiGeneratedCV] = useState<{
    summary: string;
    bullets: string[];
  } | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Status style helper
  const getStatusBadgeStyle = (status: Candidacy["status"]) => {
    switch (status) {
      case "Envoyée":
        return "bg-blue-100 text-blue-700 uppercase tracking-widest text-[9px] font-bold px-2.5 py-1 rounded-full";
      case "Analyse":
        return "bg-amber-100 text-amber-700 uppercase tracking-widest text-[9px] font-bold px-2.5 py-1 rounded-full";
      case "Entretien":
        return "bg-purple-100 text-purple-700 uppercase tracking-widest text-[9px] font-bold px-2.5 py-1 rounded-full";
      case "Acceptée":
        return "bg-emerald-100 text-emerald-700 uppercase tracking-widest text-[9px] font-bold px-2.5 py-1 rounded-full";
      case "Refusée":
        return "bg-red-100 text-red-700 uppercase tracking-widest text-[9px] font-bold px-2.5 py-1 rounded-full";
      default:
        return "bg-slate-100 text-slate-700 uppercase tracking-widest text-[9px] font-bold px-2.5 py-1 rounded-full";
    }
  };

  // Add experience handler
  const handleAddExperience = () => {
    if (!newExpRole || !newExpCompany) return;
    const newExp = {
      id: "exp-" + Date.now(),
      role: newExpRole,
      company: newExpCompany,
      duration: newExpDuration || "2026",
      description: newExpDesc
    };
    setExperiences([...experiences, newExp]);
    setNewExpRole("");
    setNewExpCompany("");
    setNewExpDuration("");
    setNewExpDesc("");
  };

  // Delete experience handler
  const handleDeleteExperience = (id: string) => {
    setExperiences(experiences.filter(exp => exp.id !== id));
  };

  // Add education handler
  const handleAddEducation = () => {
    if (!newEduDiploma || !newEduSchool) return;
    const newEdu = {
      id: "edu-" + Date.now(),
      diploma: newEduDiploma,
      school: newEduSchool,
      year: newEduYear || "2026"
    };
    setEducation([...education, newEdu]);
    setNewEduDiploma("");
    setNewEduSchool("");
    setNewEduYear("");
  };

  // Delete education handler
  const handleDeleteEducation = (id: string) => {
    setEducation(education.filter(edu => edu.id !== id));
  };

  // Save profile modifications
  const handleSaveProfile = () => {
    const updatedSkills = skillsStr
      .split(",")
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const updatedProfile: CandidateProfile = {
      ...profile,
      name,
      jobTitle,
      photo,
      experienceYears: Number(experienceYears),
      skills: updatedSkills,
      experiences,
      education,
      portfolioUrl: portfolio,
      contact: {
        email,
        phone,
        whatsapp,
        linkedin
      }
    };
    onUpdateProfile(updatedProfile);
    alert("Profil candidat mis à jour avec succès localement !");
  };

  // Gemini CV generator API call (Point 10 - suggestions IA et aide rédaction CV)
  const handleTriggerAICV = async () => {
    if (!rawExperienceInput) {
      alert("Veuillez saisir brièvement vos projets ou expériences brutes.");
      return;
    }
    setIsAiLoading(true);
    try {
      const res = await fetch("/api/gemini/generate-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name,
          jobTitle: jobTitle,
          skills: skillsStr,
          experiencesSummary: rawExperienceInput
        })
      });
      const data = await res.json();
      setAiGeneratedCV(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Apply AI summary to current profile state
  const handleApplyAISummary = () => {
    if (!aiGeneratedCV) return;
    // Set experience input or description with the result
    setRawExperienceInput(prev => `${prev}\n\nRésumé IA : ${aiGeneratedCV.summary}`);
    alert("Le résumé rédigé par l'IA a été ajouté à votre zone d'édition ! Vous pouvez cliquer sur Enregistrer votre profil.");
  };

  // Filter saved offers
  const savedOffersList = offers.filter(o => profile.savedJobs.includes(o.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Tab select buttons */}
      <div className="flex border-b border-slate-200 overflow-x-auto gap-4">
        <button
          onClick={() => setActiveTab("profile")}
          className={`pb-4 px-1 text-sm font-semibold transition whitespace-nowrap ${
            activeTab === "profile"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          🧑‍💻 Mon Profil Candidat
        </button>
        <button
          onClick={() => setActiveTab("candidacies")}
          className={`pb-4 px-1 text-sm font-semibold transition whitespace-nowrap ${
            activeTab === "candidacies"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          💼 Mes Candidatures ({candidacies.length})
        </button>
        <button
          onClick={() => setActiveTab("favorites")}
          className={`pb-4 px-1 text-sm font-semibold transition whitespace-nowrap ${
            activeTab === "favorites"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          ❤️ Offres Favorites ({savedOffersList.length})
        </button>
        <button
          onClick={() => setActiveTab("ai-helper")}
          className={`pb-4 px-1 text-sm font-semibold transition whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === "ai-helper"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-violet-600 hover:text-violet-800"
          }`}
        >
          <Sparkles className="h-4 w-4 text-violet-500 animate-pulse" />
          Générateur de CV Assistant IA
        </button>
      </div>

      <div className="mt-8">
        
        {/* TAB 1: EDIT PROFILE */}
        {activeTab === "profile" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            
            {/* General candidate metadata card */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-[0_1px_2px_rgba(0,0,0,0.05)] space-y-4">
                <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-2">Informations Générales</h3>
                
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Nom complet</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm focus:border-blue-500 text-slate-800 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Titre du poste visé</label>
                    <input
                      type="text"
                      value={jobTitle}
                      onChange={(e) => setJobTitle(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm focus:border-blue-500 text-slate-800 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Années d'expérience</label>
                    <input
                      type="number"
                      value={experienceYears}
                      onChange={(e) => setExperienceYears(Number(e.target.value))}
                      className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm focus:border-blue-500 text-slate-800 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Photo de profil (URL)</label>
                    <input
                      type="text"
                      value={photo}
                      onChange={(e) => setPhoto(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm focus:border-blue-500 text-slate-800 outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Site Portfolio / Web</label>
                    <input
                      type="text"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      placeholder="https://..."
                      className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm focus:border-blue-500 text-slate-800 outline-none"
                    />
                  </div>
                </div>

                {/* Skills configuration */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    Compétences techniques (séparées par une virgule)
                  </label>
                  <input
                    type="text"
                    value={skillsStr}
                    onChange={(e) => setSkillsStr(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 py-2 px-3 text-sm focus:border-blue-500 text-slate-800 outline-none"
                    placeholder="React, TypeScript, CSS, Node..."
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {skillsStr.split(",").map((s, i) => s.trim() && (
                      <span key={i} className="rounded-md bg-blue-50 px-2 py-0.5 text-xs text-blue-700 font-medium font-mono">
                        {s.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Professional Experience List with add form */}
              <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-[0_1px_2px_rgba(0,0,0,0.05)] space-y-4">
                <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-2">Expériences Professionnelles</h3>
                
                {/* Exp list rendering */}
                <div className="space-y-4">
                  {experiences.map((exp, i) => (
                    <div key={exp.id || i} className="flex items-start justify-between border-l-2 border-slate-200 pl-4 py-1">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{exp.role}</h4>
                        <div className="text-xs text-slate-500 font-medium">
                          {exp.company} | <span className="font-semibold text-blue-600">{exp.duration}</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {exp.description}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDeleteExperience(exp.id)}
                        className="rounded-full p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 transition"
                        title="Supprimer"
                      >
                        <Trash className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add dynamic Experience Form */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                  <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <Plus className="h-4 w-4" />
                    Ajouter une expérience
                  </span>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      placeholder="Poste (Ex: Dev Frontend)"
                      value={newExpRole}
                      onChange={(e) => setNewExpRole(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white py-1 px-3 text-xs outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Entreprise (Ex: Google)"
                      value={newExpCompany}
                      onChange={(e) => setNewExpCompany(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white py-1 px-3 text-xs outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Durée (Ex: Jan 2024 - Présent)"
                      value={newExpDuration}
                      onChange={(e) => setNewExpDuration(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white py-1 px-3 text-xs outline-none"
                    />
                  </div>
                  <textarea
                    placeholder="Description succincte de vos réalisations clés..."
                    rows={2}
                    value={newExpDesc}
                    onChange={(e) => setNewExpDesc(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white p-2 text-xs outline-none"
                  />
                  <button
                    onClick={handleAddExperience}
                    className="rounded-lg bg-slate-800 text-white px-3 py-1.5 text-xs font-bold hover:bg-slate-700 transition"
                  >
                    Ajouter à la liste
                  </button>
                </div>
              </div>

              {/* Education and courses */}
              <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-[0_1px_2px_rgba(0,0,0,0.05)] space-y-4">
                <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-2">Diplômes & Formations</h3>
                
                <div className="space-y-3">
                  {education.map((edu, i) => (
                    <div key={edu.id || i} className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs">{edu.diploma}</h4>
                        <div className="text-[11px] text-slate-500">
                          {edu.school} • <span className="font-semibold text-slate-700">{edu.year}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteEducation(edu.id)}
                        className="rounded-full p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 transition"
                      >
                        <Trash className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add dynamic Education Form */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                  <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <Plus className="h-4 w-4" />
                    Ajouter une formation
                  </span>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      placeholder="Diplôme (Ex: Master Informatique)"
                      value={newEduDiploma}
                      onChange={(e) => setNewEduDiploma(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white py-1 px-3 text-xs outline-none"
                    />
                    <input
                      type="text"
                      placeholder="École (Ex: Sorbonne)"
                      value={newEduSchool}
                      onChange={(e) => setNewEduSchool(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white py-1 px-3 text-xs outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Année d'obtention"
                      value={newEduYear}
                      onChange={(e) => setNewEduYear(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white py-1 px-3 text-xs outline-none"
                    />
                  </div>
                  <button
                    onClick={handleAddEducation}
                    className="rounded-lg bg-slate-800 text-white px-3 py-1.5 text-xs font-bold hover:bg-slate-700 transition"
                  >
                    Ajouter ce diplôme
                  </button>
                </div>
              </div>

            </div>

            {/* Right column: Interactive profile preview & Contact details */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-[0_1px_2px_rgba(0,0,0,0.05)] text-center">
                <img
                  src={photo || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"}
                  alt={name}
                  className="h-24 w-24 rounded-full mx-auto object-cover border-2 border-blue-500"
                  referrerPolicy="no-referrer"
                />
                <h3 className="font-extrabold text-slate-900 text-lg mt-3">{name || "Nom du candidat"}</h3>
                <p className="text-xs text-blue-600 font-semibold mt-1">{jobTitle || "Recherche d'emploi"}</p>
                <p className="text-xs text-slate-400 mt-0.5">{experienceYears} ans d'expérience</p>
                
                <button
                  onClick={handleSaveProfile}
                  className="mt-6 w-full rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500 flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
                >
                  <Save className="h-4 w-4" />
                  Enregistrer mon profil
                </button>
              </div>

              {/* Contact config */}
              <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-[0_1px_2px_rgba(0,0,0,0.05)] space-y-4">
                <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">Coordonnées de de contact</h3>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase">Adresse E-mail</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase">Téléphone</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase">Lien WhatsApp</label>
                    <input
                      type="text"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase">Profil LinkedIn URL</label>
                    <input
                      type="text"
                      value={linkedin}
                      onChange={(e) => setLinkedin(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 py-1.5 px-3 text-xs text-slate-800 outline-none"
                    />
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* TAB 2: MY CURRENT CANDIDACIES (Demandée au point 5 - Suivi de statut de candidature) */}
        {activeTab === "candidacies" && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Suivi en temps réel de mes candidatures</h3>
                <p className="text-xs text-slate-500">Mises à jour instantanées de l'état d'avancement par les services RH</p>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {candidacies.length} Candidatures actives
              </span>
            </div>

            {candidacies.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <p>Vous n'avez pas encore postulé à des offres d'emploi.</p>
                <p className="text-xs mt-1">Explorez les offres d'emploi courantes et postulez en un clic !</p>
              </div>
            ) : (
              <div className="space-y-4">
                {candidacies.map((cand) => {
                  const jobInfo = offers.find(o => o.id === cand.jobId);
                  return (
                    <div key={cand.id} className="rounded-xl border border-slate-200 p-5 hover:bg-slate-50 transition flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl mt-1">🏢</span>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{cand.jobTitle}</h4>
                          <p className="text-xs font-semibold text-blue-600 mt-0.5">{cand.companyName}</p>
                          <div className="flex items-center gap-2 mt-2 text-[11px] text-slate-400">
                            <span>Postulé le : {new Date(cand.appliedAt).toLocaleDateString("fr-FR")}</span>
                            <span>•</span>
                            <span className="font-medium text-slate-500">CV : {cand.cvName}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-start md:items-end gap-2.5">
                        {/* Dynamic Status Badges (Point 5 - Suivi de statut: Envoyée, Analyse, Entretien, Acceptée, Refusée) */}
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs text-slate-500">Statut actuel :</span>
                          <span className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-bold leading-none ${getStatusBadgeStyle(cand.status)}`}>
                            {cand.status}
                          </span>
                        </div>

                        {cand.aiScore && (
                          <div className="flex items-center gap-1.5 text-xs">
                            <span className="text-violet-600 font-bold flex items-center gap-0.5">
                              <Sparkles className="h-3 w-3" /> IA Match :
                            </span>
                            <span className="font-mono font-black text-slate-800 bg-violet-50 px-2 py-0.5 rounded-md">
                              {cand.aiScore}%
                            </span>
                          </div>
                        )}

                        {/* Recruiter feedback notes */}
                        {cand.notes && (
                          <p className="text-xs text-slate-500 mt-1 max-w-md bg-slate-100 p-2.5 rounded-lg border border-slate-200">
                            <strong>Note du recruteur :</strong> {cand.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: BOOKMARKED JOBS */}
        {activeTab === "favorites" && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Mes opportunités sauvegardées</h3>
              <p className="text-xs text-slate-500">Gardez un œil sur les postes de premier choix à pourvoir prochainement</p>
            </div>

            {savedOffersList.length === 0 ? (
              <p className="text-center py-12 text-slate-400 text-sm">Aucune offre sauvegardée pour le moment.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedOffersList.map((job) => (
                  <div key={job.id} className="rounded-xl border border-slate-200 p-4 hover:border-blue-500 hover:shadow-sm transition flex gap-3 relative">
                    <img src={job.logo} alt={job.company} className="h-10 w-10 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-900 text-xs truncate">{job.title}</h4>
                      <p className="text-xs font-semibold text-blue-600">{job.company}</p>
                      <p className="text-[11px] text-slate-400 mt-1">{job.location} | {job.contractType}</p>
                      
                      <button
                        onClick={() => {
                          const element = document.getElementById("job-listing-section");
                          if (element) element.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="text-[11px] font-bold text-blue-600 hover:underline mt-2.5 flex items-center gap-0.5"
                      >
                        Consulter cette offre <ExternalLink className="h-3 w-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onToggleSaved(job.id)}
                      className="absolute top-3 right-3 text-red-500 hover:scale-105 transition"
                    >
                      <Heart className="h-4 w-4 fill-current" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: GEMINI GENERATION CO-PILOT */}
        {activeTab === "ai-helper" && (
          <div className="bg-white p-6 rounded-2xl border border-slate-250 bg-gradient-to-br from-violet-50/50 to-white shadow-xl space-y-6">
            <div className="border-b border-violet-100 pb-3 flex items-center gap-2">
              <div className="h-10 w-10 rounded-lg bg-violet-600 text-white flex items-center justify-center shadow-lg shadow-violet-600/20">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Aide à la Rédaction de CV avec IA Gemini Générative</h3>
                <p className="text-xs text-slate-500">Transformez vos expériences brutes en puces à fort impact avec métriques réalistes !</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                    Décrivez brièvement vos expériences brutes ou projets
                  </label>
                  <textarea
                    rows={6}
                    value={rawExperienceInput}
                    onChange={(e) => setRawExperienceInput(e.target.value)}
                    placeholder="Ex: J'ai fait un site e-commerce l'année dernière en groupe de 3 personnes avec React et Postgres. J'ai aussi codé une API Node.js assez rapide..."
                    className="w-full rounded-xl border border-slate-200 p-4 text-xs text-slate-800 outline-none focus:border-violet-500"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleTriggerAICV}
                  disabled={isAiLoading}
                  className="w-full rounded-xl bg-violet-600 py-3 text-xs font-bold text-white transition hover:bg-violet-700 hover:shadow-md flex items-center justify-center gap-1.5 active:scale-95"
                >
                  {isAiLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Génération en cours par Gemini...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Optimiser ma présentation de CV
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-900 text-white p-6 rounded-2xl relative min-h-[250px] flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-violet-400">Présentation optimisée par Gemini</span>
                  
                  {aiGeneratedCV ? (
                    <div className="mt-4 space-y-4">
                      
                      {/* Summary output */}
                      <div>
                        <h4 className="text-xs font-bold text-slate-300">Accroche de Profil suggérée</h4>
                        <p className="font-serif italic text-xs text-slate-200 mt-1 lines-clamp-3 leading-relaxed">
                          "{aiGeneratedCV.summary}"
                        </p>
                      </div>

                      {/* Bullets output */}
                      <div>
                        <h4 className="text-xs font-bold text-slate-300">Puces clés rédigées avec action & métriques</h4>
                        <ul className="mt-2 space-y-2">
                          {aiGeneratedCV.bullets.map((bullet, idx) => (
                            <li key={idx} className="text-xs text-slate-300 flex items-start gap-1.5">
                              <span className="text-violet-400 font-bold">•</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>
                  ) : (
                    <div className="text-center py-12 text-slate-500 text-xs">
                      Saisissez votre expérience sur la gauche puis cliquez sur <br />
                      <strong>Optimiser ma présentation</strong> pour afficher la puissance de l'IA.
                    </div>
                  )}
                </div>

                {aiGeneratedCV && (
                  <div className="mt-4 border-t border-slate-800 pt-3 flex gap-2">
                    <button
                      onClick={handleApplyAISummary}
                      type="button"
                      className="rounded-lg bg-white/15 px-3 py-1 text-[11px] font-bold text-white hover:bg-white/20 transition flex items-center gap-1"
                    >
                      <RefreshCw className="h-3 w-3" /> Appliquer le résumé
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
