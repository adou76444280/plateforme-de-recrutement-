import React, { useState } from "react";
import { Briefcase, User, ShieldAlert, MessageSquare, Bell, Sparkles, Check, CheckCircle } from "lucide-react";
import { AppNotification, Message } from "../types";

interface NavbarProps {
  currentRole: "candidate" | "recruiter" | "admin";
  onRoleChange: (role: "candidate" | "recruiter" | "admin") => void;
  notifications: AppNotification[];
  messages: Message[];
  onOpenMessages: () => void;
  onClearNotifications: () => void;
  onMenuClick: (menu: "search" | "space" | "notifications") => void;
}

export default function Navbar({
  currentRole,
  onRoleChange,
  notifications,
  messages,
  onOpenMessages,
  onClearNotifications,
  onMenuClick
}: NavbarProps) {
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const unreadNotifs = notifications.filter(n => !n.read);
  const unreadMessages = messages.filter(m => !m.read && m.senderRole === "recruiter");
  const [activeTab, setActiveTab] = useState<"search" | "space">("search");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo & Tabs */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Talent<span className="text-blue-600">Link</span>
              </span>
              <div className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">
                Recrutement 2026
              </div>
            </div>
          </div>

          {/* Candidate-specific tabs loaded next to brand */}
          {currentRole === "candidate" && (
            <div className="hidden md:flex items-center gap-1 border-l border-slate-200 pl-6 h-8">
              <button
                onClick={() => {
                  setActiveTab("search");
                  onMenuClick("search");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  activeTab === "search"
                    ? "bg-slate-100 text-blue-600"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                🔍 Trouver un job
              </button>
              <button
                onClick={() => {
                  setActiveTab("space");
                  onMenuClick("space");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  activeTab === "space"
                    ? "bg-slate-100 text-blue-600"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                🧑‍💻 Espace Profil & CV
              </button>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          
          {/* Quick Role Switcher Panel */}
          <div className="hidden sm:flex items-center gap-1 rounded-xl bg-slate-100 p-1">
            <button
              onClick={() => onRoleChange("candidate")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                currentRole === "candidate"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <User className="h-3.5 w-3.5" />
              Espace Candidat
            </button>
            <button
              onClick={() => onRoleChange("recruiter")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                currentRole === "recruiter"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              Espace Recruteur (RH)
            </button>
            <button
              onClick={() => onRoleChange("admin")}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                currentRole === "admin"
                  ? "bg-white text-amber-700 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              Admin
            </button>
          </div>

          {/* Quick Switch Select for mobile screens */}
          <div className="sm:hidden">
            <select
              value={currentRole}
              onChange={(e) => onRoleChange(e.target.value as any)}
              className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-xs font-semibold text-slate-800 focus:outline-none"
            >
              <option value="candidate">🧑‍💻 Candidat</option>
              <option value="recruiter">🏢 Recruteur (RH)</option>
              <option value="admin">🔑 Admin</option>
            </select>
          </div>

          {/* Notifications & Messaging Buttons */}
          <div className="flex items-center gap-2">
            
            {/* Messenger Toggle */}
            <button
              onClick={onOpenMessages}
              title="Messagerie interne"
              className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition"
            >
              <MessageSquare className="h-5 w-5" />
              {unreadMessages.length > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {unreadMessages.length}
                </span>
              )}
            </button>

            {/* Notifications Panel Trigger */}
            <div className="relative">
              <button
                onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition"
              >
                <Bell className="h-5 w-5" />
                {unreadNotifs.length > 0 && (
                  <span className="absolute top-1 right-1 flex h-1.5 w-1.5 rounded-full bg-blue-600 ring-2 ring-white"></span>
                )}
              </button>

              {showNotifDropdown && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white py-2 shadow-xl">
                  <div className="flex items-center justify-between border-b border-slate-100 px-4 pb-2">
                    <span className="text-sm font-bold text-slate-900 flex items-center gap-1">
                      <Sparkles className="h-4 w-4 text-blue-600" />
                      Notifications des activités
                    </span>
                    {unreadNotifs.length > 0 && (
                      <button
                        onClick={() => {
                          onClearNotifications();
                          setShowNotifDropdown(false);
                        }}
                        className="text-[11px] font-medium text-blue-600 hover:underline"
                      >
                        Tout lire
                      </button>
                    )}
                  </div>
                  <div className="max-h-60 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="py-8 text-center text-xs text-slate-400">
                        Aucune nouvelle notification
                      </p>
                    ) : (
                      notifications.slice(0, 5).map((notif) => (
                        <div
                          key={notif.id}
                          className={`px-4 py-2.5 transition hover:bg-slate-50 text-left ${
                            !notif.read ? "bg-blue-50/50" : ""
                          }`}
                        >
                          <div className="flex justify-between items-start gap-1">
                            <span className="text-xs font-semibold text-slate-900">
                              {notif.title}
                            </span>
                            <span className="text-[9px] text-slate-400 whitespace-nowrap">
                              {new Date(notif.timestamp).toLocaleTimeString("fr-FR", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">
                            {notif.message}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Account Indicator */}
            <div className="h-8 w-8 ml-1 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-xs font-bold uppercase ring-2 ring-blue-100">
              {currentRole === "candidate" ? "C" : currentRole === "recruiter" ? "RH" : "AD"}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}
