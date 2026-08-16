'use client';

import React from 'react';
import Image from 'next/image';
import { LogOut, UserCheck } from 'lucide-react';

interface HeaderProps {
  userRole?: string;
  userName?: string;
}

export default function Header({ userRole = 'Agent de Saisie', userName = 'Kouassi A.' }: HeaderProps) {
  const handleLogout = () => {
    // Insérez ici votre logique de déconnexion (ex: NextAuth, supression cookie/token)
    if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
      window.location.href = '/login';
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* BLOC GAUCHE : LOGO CEI FIXE + TITRE */}
          <div className="flex items-center space-x-4">
            <div className="relative w-14 h-14 flex-shrink-0">
              <Image
                src="/logo cei.png" // Placez votre image dans le dossier public/LO.png
                alt="Logo CEI Côte d'Ivoire"
                fill
                className="object-contain"
                priority
              />
            </div>
            
            <div className="hidden sm:block border-l border-slate-200 pl-4">
              <h1 className="text-base font-bold text-slate-900 uppercase tracking-tight leading-tight">
                Commission Électorale Indépendante
              </h1>
              <p className="text-xs font-semibold text-orange-600 uppercase tracking-wide">
                Gestion des Dossiers de Candidature
              </p>
            </div>
          </div>

          {/* BLOC DROITE : USER INFO & DÉCONNEXION */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-3 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
              <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center font-bold text-xs">
                <UserCheck className="w-4 h-4" />
              </div>
              <div className="text-left text-xs">
                <p className="font-semibold text-slate-800">{userName}</p>
                <p className="text-slate-500">{userRole}</p>
              </div>
            </div>

            {/* BOUTON DÉCONNEXION */}
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-rose-500/20"
              title="Se déconnecter"
            >
              <LogOut className="w-4 h-4 text-rose-600" />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>

        </div>
      </div>
      
      {/* LIGNE TRICOLORE SYMBOOLIQUE (Orange, Blanc, Vert) */}
      <div className="h-1 w-full flex">
        <div className="h-full w-1/3 bg-orange-500" />
        <div className="h-full w-1/3 bg-white" />
        <div className="h-full w-1/3 bg-emerald-600" />
      </div>
    </header>
  );
}