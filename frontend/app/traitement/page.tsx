// app/page.tsx
"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const taches = [
  { label: "Saisie", role: "Agent de saisie", href: "/saisie", icon: "ti-keyboard", color: "bg-blue-50 text-blue-600" },
  { label: "Numérisation", role: "Agent de numérisation", href: "/numerisation", icon: "ti-scan", color: "bg-purple-50 text-purple-600" },
  { label: "Vérification", role: "Agent de vérification", href: "/verification", icon: "ti-shield-check", color: "bg-emerald-50 text-emerald-600" },
  { label: "Analyse", role: "Agent d'analyse", href: "/analyse", icon: "ti-chart-dots", color: "bg-amber-50 text-amber-600" },
  { label: "Administrateur", role: "Accès complet", href: "/admin", icon: "ti-settings-2", color: "bg-orange-50 text-[#E27D24]", divider: true },
];

export default function Home() {
  const [open, setOpen] = useState(false);
  const [agentName, setAgentName] = useState("Traitement"); // Nom de l'agent connecté (ex: "Alhssane F. Bah")

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col font-sans">

      {/* Header Blanc avec bordure subtile */}
       <header className="fixed top-0 left-0 right-0 h-20 bg-white border-b border-gray-200 shadow-sm px-6 flex items-center justify-between z-50">
            <div className="flex items-center space-x-4">
              <Image src="/logo cei.png" alt="Logo CEI" width={65} height={65} priority />
              <div className="hidden md:block">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Commission Électorale Indépendante</p>
                <p className="text-sm font-extrabold text-gray-800 tracking-tight">Gestion des Candidatures</p>
              </div>
            </div>
    
            <div className="hidden lg:block bg-orange-50 border border-orange-200 px-4 py-2 rounded-full">
              <span className="text-sm font-semibold text-[#E27D24] flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#E27D24] animate-pulse"></span>
                Traitement de Dossier • Mode Édition
              </span>
            </div>
    
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-xl text-gray-400 font-medium">Traitement</p>
                  <p className="text-sm font-bold text-gray-800">{agentName}</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-[#E27D24] text-white flex items-center justify-center font-bold shadow-md">
                  {agentName.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
              <div className="h-8 w-px bg-gray-200"></div>
              <Link href="/saisie" className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </Link>
            </div>
          </header>

      {/* Centre Ajusté : Remonté vers le haut avec justify-start et pt-20/md:pt-32 */}
      <div className="flex-1 flex flex-col items-center justify-center pt-20 md:pt-32 gap-4 px-4">
        <div className="text-center space-y-1">
          <h1 className="text-slate-900 text-2xl md:text-3xl font-black uppercase tracking-tight">Bienvenue sur la plateforme</h1>
          <p className="text-slate-500 text-sm md:text-base font-medium">Veuillez sélectionner une tâche pour commencer le traitement</p>
        </div>

        {/* Wrapper unique qui gère le hover bouton + menu */}
        <div
          className="relative mt-2"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          {/* Bouton Traitement Orange de la CEI */}
          <button className="flex items-center gap-2 px-8 py-4 bg-[#E27D24] hover:bg-[#d0721f] text-white text-sm font-bold uppercase tracking-wider rounded-xl transition-all duration-150 shadow-lg shadow-orange-500/20 transform active:scale-95">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
            </svg>
            Traitement
            <svg xmlns="http://www.w3.org/2000/svg" className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>

          {/* Zone invisible qui relie le bouton au menu (évite le gap) */}
          {open && <div className="absolute left-0 right-0 h-3 top-full" />}

          {/* Dropdown Blanc Professionnel */}
          {open && (
            <div className="absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-64 bg-white border border-slate-200 rounded-2xl p-2 z-50 shadow-[0_20px_40px_rgba(15,23,42,0.08)] animate-in fade-in slide-in-from-top-2 duration-150">
              {taches.map((t) => (
                <div key={t.label}>
                  {t.divider && <div className="my-1.5 border-t border-slate-100" />}
                  <Link
                    href={t.href}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 font-bold ${t.color}`}>
                      <i className={`ti ${t.icon} text-base`} />
                    </div>
                    <div>
                      <p className="text-slate-800 text-sm font-bold group-hover:text-[#E27D24] transition-colors">{t.label}</p>
                      <p className="text-slate-400 text-[10px] font-medium">{t.role}</p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Status bar */}
        <div className="flex items-center gap-2 mt-4 bg-white border border-slate-200 rounded-full px-4 py-1.5 text-slate-500 text-xs font-medium shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
          Système opérationnel · Élections municipales 2026
        </div>
      </div>

    </main>
  );
}