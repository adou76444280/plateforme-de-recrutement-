import React, { useState } from "react";
import { BookOpen, Star, Sparkles, MapPin, Phone, Mail, Clock, ShieldAlert } from "lucide-react";
import { CAREER_ARTICLES } from "../mockData";

export default function Footer() {
  const [showModal, setShowModal] = useState<"about" | "contact" | "faq" | "blog" | "terms" | null>(null);

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-xs font-sans">
      
      {/* Dynamic informational content popup to satisfy extra pages request */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          
          <div>
            <span className="font-bold text-white text-sm block mb-3">À propos de TalentLink</span>
            <p className="text-[11px] leading-relaxed mb-3">
              Solution technologique de pointe née en 2026, associant la rigueur humaine d'équipes RH d'exception aux modèles d'IA générative Gemini pour optimiser le matching et la rédaction de CV.
            </p>
            <button
              onClick={() => setShowModal("about")}
              className="text-blue-400 hover:underline font-bold text-[11px]"
            >
              En savoir plus →
            </button>
          </div>

          <div>
            <span className="font-bold text-white text-sm block mb-3 font-libre">Aide & FAQ</span>
            <p className="text-[11px] leading-relaxed mb-3">
              Des questions sur le fonctionnement du matching IA, l'édition de vos offres d'emploi ou le téléchargement de CV certifiés ?
            </p>
            <button
              onClick={() => setShowModal("faq")}
              className="text-blue-400 hover:underline font-bold text-[11px]"
            >
              Consulter la FAQ →
            </button>
          </div>

          <div>
            <span className="font-bold text-white text-sm block mb-3">Blog Carrière</span>
            <p className="text-[11px] leading-relaxed mb-3">
              Découvrez nos articles sur l'optimisation de CV, la négociation de salaire ou la transition vers le télétravail hybride.
            </p>
            <button
              onClick={() => setShowModal("blog")}
              className="text-blue-400 hover:underline font-bold text-[11px]"
            >
              Lire les articles →
            </button>
          </div>

          <div>
            <span className="font-bold text-white text-sm block mb-3">Assistance & Contact</span>
            <p className="text-[11px] leading-relaxed mb-3">
              Nos conseillers TalentLink vous répondent par e-mail ou sur notre ligne d'assistance pour toute réclamation.
            </p>
            <button
              onClick={() => setShowModal("contact")}
              className="text-blue-400 hover:underline font-bold text-[11px]"
            >
              Nous contacter →
            </button>
          </div>

        </div>
      </div>

      {/* Copyrigth and legal terms row */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-left">
        <div>
          <span className="text-sm font-bold text-slate-100 flex items-center gap-1">
            Talent<span className="text-blue-400">Link</span>
          </span>
          <p className="text-[10px] text-slate-500 mt-1">© 2026 TalentLink France Inc. Tous droits réservés. Construit avec passion et rigueur.</p>
        </div>

        <div className="flex gap-4 text-[11px]">
          <button onClick={() => setShowModal("terms")} className="hover:text-white hover:underline transition">Conditions Générales d'Utilisation</button>
          <button onClick={() => setShowModal("terms")} className="hover:text-white hover:underline transition">Confidentialité & RGPD</button>
        </div>
      </div>

      {/* EXTRA DETAILS INFO POPUP SCREEN */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm text-left">
          <div className="w-full max-w-2xl bg-white text-slate-800 rounded-3xl p-6 shadow-2xl relative max-h-[85vh] overflow-y-auto font-sans">
            <button
              onClick={() => setShowModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 font-bold"
            >
              ✕
            </button>

            {showModal === "about" && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">À Propos de TalentLink</h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  TalentLink est une plateforme de recrutement innovante conçue pour simplifier la vie des professionnels des ressources humaines et sublimer le parcours des talents à l'ère numérique.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-blue-600 font-bold block text-sm">Matching IA</span>
                    <p className="text-[11px] text-slate-500 mt-1">Évaluation immédiate d'adéquation entre l'offre et les compétences du profil.</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-blue-600 font-bold block text-sm">Messagerie Directe</span>
                    <p className="text-[11px] text-slate-500 mt-1">Dialogue continu fluide et instantané pour planifier vos entretiens sans tracas.</p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-blue-600 font-bold block text-sm">Suivi temps réel</span>
                    <p className="text-[11px] text-slate-500 mt-1">Visibilité absolue du candidat sur l'état d'avancement de son dossier de candidature.</p>
                  </div>
                </div>
              </div>
            )}

            {showModal === "faq" && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">Foire Aux Questions (FAQ)</h3>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs">● Comment est calculé le score de Matching IA ?</h4>
                    <p className="text-[11px] text-slate-650 mt-1 pl-3 leading-relaxed">
                      Notre algorithme croise la sémantique de l'offre (compétences, rôle, exigences de niveau) avec les qualifications listées par le candidat pour formuler un pourcentage de compatibilité grâce à l'API Gemini 3.5.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs">● Les données de mon CV sont-elles sécurisées ?</h4>
                    <p className="text-[11px] text-slate-650 mt-1 pl-3 leading-relaxed">
                      Oui. TalentLink est conforme aux réglementations européennes du RGPD. Vos coordonnées ne sont transmises qu'aux recruteurs officiels chez qui vous postulez volontairement.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs">● Puis-je publier des annonces gratuitement ?</h4>
                    <p className="text-[11px] text-slate-650 mt-1 pl-3 leading-relaxed">
                      L'inscription et le dépôt des premières annonces d'emploi sont entièrement gratuits. Des forfaits Premium existent pour mettre des offres en vedette ("isFeatured").
                    </p>
                  </div>
                </div>
              </div>
            )}

            {showModal === "blog" && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">Blog Carrière TalentLink</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {CAREER_ARTICLES.map((art) => (
                    <div key={art.id} className="rounded-2xl border border-slate-200 p-4 hover:bg-slate-50/50 transition">
                      <span className="text-[9px] font-bold text-blue-600 block uppercase">{art.category}</span>
                      <h4 className="font-extrabold text-slate-950 text-xs mt-1">{art.title}</h4>
                      <p className="text-[11px] text-slate-600 mt-2 leading-relaxed line-clamp-3">{art.summary}</p>
                      <button
                        onClick={() => alert(`Lecture simulée de : ${art.title}\n\n${art.content}`)}
                        className="text-[11px] font-bold text-blue-600 hover:underline mt-3 block"
                      >
                        Lire l'article complet ({art.readTime}) →
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showModal === "contact" && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">Assistance & Formulaire de contact</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-slate-600 text-xs text-center py-2">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <MapPin className="h-4 w-4 mx-auto text-blue-500 mb-1" />
                    <strong>Siège Social</strong>
                    <span className="block text-[10px] text-slate-400 mt-1">75 Avenue des Champs-Élysées, Paris</span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <Phone className="h-4 w-4 mx-auto text-blue-500 mb-1" />
                    <strong>Téléphone</strong>
                    <span className="block text-[10px] text-slate-400 mt-1">+33 (0)1 42 00 24 24</span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <Mail className="h-4 w-4 mx-auto text-blue-500 mb-1" />
                    <strong>Courriel support</strong>
                    <span className="block text-[10px] text-slate-400 mt-1">support@talentlink.fr</span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" placeholder="Votre nom" className="rounded-lg border border-slate-200 py-2 px-3 text-xs outline-none" />
                    <input type="email" placeholder="Adresse e-mail" className="rounded-lg border border-slate-200 py-2 px-3 text-xs outline-none" />
                  </div>
                  <textarea placeholder="Décrivez votre demande d'assistance..." rows={3} className="w-full rounded-xl border border-slate-200 p-3 text-xs outline-none" />
                  <button
                    onClick={() => {
                      alert("Message transmis avec succès ! Notre équipe d'assistance reviendra vers vous sous 24h.");
                      setShowModal(null);
                    }}
                    type="button"
                    className="w-full rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white hover:bg-slate-800 transition"
                  >
                    Envoyer ma demande
                  </button>
                </div>
              </div>
            )}

            {showModal === "terms" && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-2">Conditions Générales & Politique de Confidentialité</h3>
                <div className="text-[11px] text-slate-600 space-y-3 leading-relaxed max-h-60 overflow-y-auto p-2 bg-slate-50 rounded-xl">
                  <p><strong>1. Acceptation des conditions</strong><br />En accédant au service TalentLink, vous déclarez accepter sans réserve les présentes CGU en France.</p>
                  <p><strong>2. Services fournis</strong><br />TalentLink fournit un espace de rencontre virtuel. Les recruteurs publient librement des offres d'emploi, et les candidats postulent à l'aide de leur profil personnel et documents annexes.</p>
                  <p><strong>3. Protection des Données Personnelles (RGPD)</strong><br />Conformément à la réglementation française, vous pouvez exercer vos droits d'accès, de rectification et d'effacement de vos coordonnées personnelles à tout instant depuis l'Espace Candidat.</p>
                  <p><strong>4. Utilisation de l'Intelligence Artificielle</strong><br />Le matching et l'aide à la rédaction exploitent les API de Google Cloud pour accélérer le tri et la mise en relation. Ces rapports ne se substituent en aucun cas à l'évaluation finale et souveraine des chargés de ressources humaines.</p>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </footer>
  );
}
