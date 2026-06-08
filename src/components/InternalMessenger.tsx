import React, { useState } from "react";
import { Message } from "../types";
import { MessageSquare, Send, CheckCheck, Loader2, Sparkles } from "lucide-react";

interface InternalMessengerProps {
  messages: Message[];
  currentRole: "candidate" | "recruiter" | "admin";
  onSendMessage: (content: string, recipientId: string) => void;
  onClose: () => void;
}

export default function InternalMessenger({
  messages,
  currentRole,
  onSendMessage,
  onClose
}: InternalMessengerProps) {
  const [typedText, setTypedText] = useState("");
  const [isTypingSim, setIsTypingSim] = useState(false);

  // Set the dynamic recipient based on user role
  // Default Recruiter for candidate is Sarah, Candidate for recruiter is Thomas
  const currentRecipientId = currentRole === "candidate" ? "recruiter-1" : "cand-1";
  const currentRecipientName = currentRole === "candidate" ? "Sarah Recruteur TalentLink" : "Thomas Dubois (Candidat)";

  // Filter messages exchanged with our default contact
  const conversationMessages = messages.filter(
    (m) =>
      (m.senderId === "cand-1" && m.recipientId === "recruiter-1") ||
      (m.senderId === "recruiter-1" && m.recipientId === "cand-1")
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedText.trim()) return;

    onSendMessage(typedText, currentRecipientId);
    setTypedText("");

    // Simulate instant real-time typing response from the other person (Point 9 - Messagerie avec notifications en temps réel)
    setIsTypingSim(true);
    setTimeout(() => {
      setIsTypingSim(false);
      
      const responses = currentRole === "candidate" 
        ? [
            "Bien reçu ! Votre profil a retenu notre attention. Je transmets vos disponibilités à notre équipe technique.",
            "Merci pour votre réactivité. Avez-vous pu consulter la fiche de poste complète sur notre espace ?",
            "Parfait. Si vous souhaitez modifier l'heure de notre entretien de jeudi, faites-le moi savoir !",
            "C'est noté Thomas. Nous attendons notre échange de vive voix avec grande impatience !"
          ]
        : [
            "Bonjour Sarah ! Merci beaucoup pour ce retour, c'est noté de mon côté.",
            "Absolument, je viens de mettre à jour mon dossier sur mon espace personnel.",
            "Je reste entièrement disponible si le créneau change.",
            "Super, merci et à très bientôt !"
          ];

      const randomIndex = Math.floor(Math.random() * responses.length);
      const simulatedResponse = responses[randomIndex];

      // Send simulated reply
      // If candidate is sending, the response comes from recruiter-1
      // If recruiter is sending, the response comes from cand-1
      const replierId = currentRole === "candidate" ? "recruiter-1" : "cand-1";
      onSendMessage(simulatedResponse, currentRole === "candidate" ? "cand-1" : "recruiter-1");
    }, 2000);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 w-full max-w-sm rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden flex flex-col h-[400px]">
      
      {/* Header */}
      <div className="bg-slate-900 px-4 py-3 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />
          <div className="text-xs">
            <span className="font-bold block tracking-tight">Messagerie Interne TalentLink</span>
            <span className="text-[10px] text-slate-400">Discussion avec : {currentRecipientName}</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="rounded-md hover:bg-slate-800 p-1 text-slate-400 hover:text-white text-xs"
        >
          ✕
        </button>
      </div>

      {/* Messages body */}
      <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-3">
        {conversationMessages.length === 0 ? (
          <p className="text-center py-12 text-xs text-slate-400">Aucun message échangé.</p>
        ) : (
          conversationMessages.map((msg) => {
            const isMine =
              (currentRole === "candidate" && msg.senderRole === "candidate") ||
              (currentRole === "recruiter" && msg.senderRole === "recruiter");

            return (
              <div
                key={msg.id}
                className={`flex flex-col max-w-[80%] ${
                  isMine ? "ml-auto items-end" : "mr-auto items-start"
                }`}
              >
                <span className="text-[9px] text-slate-400 mb-0.5">{msg.senderName}</span>
                <div
                  className={`rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                    isMine
                      ? "bg-blue-600 text-white rounded-tr-none"
                      : "bg-white text-slate-800 border border-slate-200 rounded-tl-none"
                  }`}
                >
                  <p>{msg.content}</p>
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-[9px] text-slate-400">
                    {new Date(msg.timestamp).toLocaleTimeString("fr-FR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                  {isMine && <CheckCheck className="h-3 w-3 text-blue-500" />}
                </div>
              </div>
            );
          })
        )}

        {/* Live typing indicator feedback */}
        {isTypingSim && (
          <div className="flex items-center gap-1.5 text-xs text-slate-400 pl-1">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            <span>En train de rédiger une réponse...</span>
          </div>
        )}
      </div>

      {/* Form input */}
      <form onSubmit={handleSubmit} className="border-t border-slate-100 p-2 flex gap-1 bg-white">
        <input
          type="text"
          value={typedText}
          onChange={(e) => setTypedText(e.target.value)}
          placeholder="Saisissez votre message..."
          className="flex-1 rounded-xl bg-slate-50 border border-slate-100 py-1.5 px-3 text-xs text-slate-800 outline-none focus:bg-white"
        />
        <button
          type="submit"
          className="rounded-xl bg-blue-600 px-3 py-1 text-white hover:bg-blue-500 transition shrink-0"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>

    </div>
  );
}
