import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import JobList from "./components/JobList";
import CandidateSpace from "./components/CandidateSpace";
import RHManagement from "./components/RHManagement";
import AdminSpace from "./components/AdminSpace";
import InternalMessenger from "./components/InternalMessenger";
import Footer from "./components/Footer";

import {
  INITIAL_OFFERS,
  INITIAL_CANDIDATE,
  INITIAL_CANDIDACIES,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS
} from "./mockData";
import { JobOffer, CandidateProfile, Candidacy, Message, AppNotification } from "./types";

export default function App() {
  // Global Role state (Candidate, Recruiter, Admin)
  const [role, setRole] = useState<"candidate" | "recruiter" | "admin">("candidate");

  // Dynamic Subtab for Candidate Workspace
  const [candidateSubPage, setCandidateSubPage] = useState<"search" | "workspace">("search");

  // Dynamic state hooks for data persistent mock simulation
  const [offers, setOffers] = useState<JobOffer[]>(INITIAL_OFFERS);
  const [profile, setProfile] = useState<CandidateProfile>(INITIAL_CANDIDATE);
  const [candidacies, setCandidacies] = useState<Candidacy[]>(INITIAL_CANDIDACIES);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);

  const [savedJobs, setSavedJobs] = useState<string[]>(INITIAL_CANDIDATE.savedJobs);
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>(
    INITIAL_CANDIDACIES.map(c => c.jobId)
  );

  // Messenger popup toggles
  const [chatOpen, setChatOpen] = useState(false);

  // Role switching controller passed to nav
  const handleRoleChange = (newRole: "candidate" | "recruiter" | "admin") => {
    setRole(newRole);
  };

  // Switch Candidate Sub views
  const handleCandidateMenuClick = (menu: "search" | "space" | "notifications") => {
    if (menu === "search") {
      setCandidateSubPage("search");
    } else if (menu === "space") {
      setCandidateSubPage("workspace");
    } else if (menu === "notifications") {
      // Set to read all and scroll to bottom
      setNotifications(notifications.map(n => ({ ...n, read: true })));
      alert("Toutes les notifications de recrutement ont été marquées comme lues !");
    }
  };

  // Job Bookmark saver (favorites)
  const handleToggleSaved = (jobId: string) => {
    let updatedSaved = [...savedJobs];
    if (updatedSaved.includes(jobId)) {
      updatedSaved = updatedSaved.filter(id => id !== jobId);
    } else {
      updatedSaved.push(jobId);
    }
    setSavedJobs(updatedSaved);
    setProfile(prev => ({ ...prev, savedJobs: updatedSaved }));
  };

  // Single-Click Fast Application Process
  const handleApply = (jobId: string, cvName: string, coverLetterName?: string) => {
    const job = offers.find(o => o.id === jobId);
    if (!job) return;

    // Build Candidacy record
    const newCandidacy: Candidacy = {
      id: "cand-new-" + Date.now(),
      jobId: jobId,
      jobTitle: job.title,
      companyName: job.company,
      candidateId: "cand-1",
      candidateName: profile.name,
      candidatePhoto: profile.photo,
      candidateJob: profile.jobTitle,
      appliedAt: new Date().toISOString().split("T")[0],
      status: "Envoyée",
      cvName: cvName,
      coverLetterName: coverLetterName,
      // Default matching score simulation
      aiScore: 82,
      aiFeedback: "Profil technique très cohérent. L'adéquation pourra être améliorée en validant de l'expérience sur d'autres stacks de développement."
    };

    // Append states
    setCandidacies([newCandidacy, ...candidacies]);
    setAppliedJobIds([...appliedJobIds, jobId]);

    // Send real-time notification
    const newNotif: AppNotification = {
      id: "notif-" + Date.now(),
      userId: "cand-1",
      title: "Candidature transmise",
      message: `Votre dossier pour le poste : "${job.title}" a été reçu par les RH de ${job.company}.`,
      read: false,
      timestamp: new Date().toISOString(),
      type: "success"
    };
    setNotifications([newNotif, ...notifications]);
  };

  // Save candidate profile update
  const handleUpdateProfile = (updatedProfile: CandidateProfile) => {
    setProfile(updatedProfile);
  };

  // Messenger helper sending a message (live and simulation responses)
  const handleSendMessage = (text: string, recipientId: string) => {
    const newMsg: Message = {
      id: "msg-" + Date.now(),
      senderId: role === "candidate" ? "cand-1" : "recruiter-1",
      senderName: role === "candidate" ? profile.name : "Sarah Recruteur TalentLink",
      senderRole: role === "candidate" ? "candidate" : "recruiter",
      recipientId: recipientId,
      content: text,
      timestamp: new Date().toISOString(),
      read: false
    };

    setMessages(prev => [...prev, newMsg]);

    // Fast status notification trigger
    if (role === "candidate") {
      const newNotif: AppNotification = {
        id: "notif-rh-" + Date.now(),
        userId: "cand-1",
        title: "Nouveau message de recrutement",
        message: `Sarah (RH) est connectée et rédige une réponse...`,
        read: false,
        timestamp: new Date().toISOString(),
        type: "info"
      };
      setNotifications(prev => [newNotif, ...prev]);
    }
  };

  // Direct chat button clicked from candidate details
  const handleOpenDirectChat = (recipientId: string, recipientName: string) => {
    setChatOpen(true);
  };

  // Recruiter: add new offer
  const handleAddOffer = (newJob: JobOffer) => {
    setOffers([newJob, ...offers]);
  };

  // Recruiter: update existing offer (featured, closed status codes)
  const handleUpdateOffer = (updated: JobOffer) => {
    setOffers(offers.map(o => o.id === updated.id ? updated : o));
  };

  // Recruiter / Admin: delete offer
  const handleDeleteOffer = (id: string) => {
    setOffers(offers.filter(o => o.id !== id));
  };

  // Recruiter: update candidacy (such as interview date, recruitment status)
  const handleUpdateCandidacy = (updated: Candidacy) => {
    setCandidacies(candidacies.map(c => c.id === updated.id ? updated : c));

    // Send notifications to candidate in real-time
    const newNotif: AppNotification = {
      id: "notif-status-" + Date.now(),
      userId: "cand-1",
      title: `Changement de statut : ${updated.jobTitle}`,
      message: `Votre dossier est passé au statut : "${updated.status}". Notes RH : ${updated.notes || "Étudié avec grand intérêt."}`,
      read: false,
      timestamp: new Date().toISOString(),
      type: "warning"
    };
    setNotifications([newNotif, ...notifications]);
  };

  // Admin delete candidacy
  const handleDeleteCandidacy = (id: string) => {
    setCandidacies(candidacies.filter(c => c.id !== id));
  };

  // Dynamic statistics passed to Hero element
  const currentStatsObj = {
    offersCount: offers.length,
    companiesCount: 4, // Simulated partner companies count
    candidatesCount: 142 // Simulated candidate users count
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] font-sans text-slate-800 animate-fade-in">
      
      {/* 1. Navbar */}
      <Navbar
        currentRole={role}
        onRoleChange={handleRoleChange}
        notifications={notifications}
        messages={messages}
        onOpenMessages={() => setChatOpen(true)}
        onClearNotifications={() => setNotifications(notifications.map(n => ({ ...n, read: true })))}
        onMenuClick={handleCandidateMenuClick}
      />

      {/* 2. Main Space Content router */}
      <main className="flex-1">
        
        {/* VIEW CODE FOR CANDIDATES */}
        {role === "candidate" && (
          <div>
            {candidateSubPage === "search" ? (
              <div>
                {/* Search Bar & Promo statistics */}
                <Hero stats={currentStatsObj} />
                
                {/* Offers Filters & Detailed view container */}
                <JobList
                  offers={offers}
                  candidateProfile={profile}
                  onApply={handleApply}
                  onToggleSaved={handleToggleSaved}
                  savedJobs={savedJobs}
                  alreadyAppliedJobIds={appliedJobIds}
                />
              </div>
            ) : (
              // Candidate Area (CV Generation helpers, profile data models)
              <CandidateSpace
                profile={profile}
                onUpdateProfile={handleUpdateProfile}
                candidacies={candidacies}
                offers={offers}
                onToggleSaved={handleToggleSaved}
              />
            )}
          </div>
        )}

        {/* VIEW CODE FOR RECRUITERS */}
        {role === "recruiter" && (
          <RHManagement
            offers={offers}
            candidacies={candidacies}
            onAddOffer={handleAddOffer}
            onUpdateOffer={handleUpdateOffer}
            onDeleteOffer={handleDeleteOffer}
            onUpdateCandidacy={handleUpdateCandidacy}
            onOpenDirectChat={handleOpenDirectChat}
          />
        )}

        {/* VIEW CODE FOR ADMIN ROOT */}
        {role === "admin" && (
          <AdminSpace
            offers={offers}
            candidacies={candidacies}
            onDeleteOffer={handleDeleteOffer}
            onDeleteCandidacy={handleDeleteCandidacy}
          />
        )}

      </main>

      {/* 3. Internal Messaging Popup (Live simulation) */}
      {chatOpen && (
        <InternalMessenger
          messages={messages}
          currentRole={role}
          onSendMessage={handleSendMessage}
          onClose={() => setChatOpen(false)}
        />
      )}

      {/* 4. Elegant footer with informational modal overlays */}
      <Footer />

    </div>
  );
}
