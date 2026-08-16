import React from 'react';
import Image from 'next/image';
function EnteteSaisie({ agentName }: { agentName: string }) {
<div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      
      {/* HEADER */}
      <header className="bg-white border-b border-gray-200 shadow-sm px-6 py-4 flex items-center justify-between z-10">
        {/* Logo & Titre National */}
        <div className="flex items-center space-x-4">
           <Image
                      src="/logo-cei.png"
                      alt="Logo CEI - Commission Électorale Indépendante"
                      width={110}
                      height={110}
                      priority
                      // style={{ objectFit: "contain", filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.15))" }}
                    />
          {/* <img 
          width={2000}
          height={100}
            src="/logo cei.png" 
            alt="Logo CEI" 
            className="h-14 w-auto object-contain"
          /> */}
          <div className="hidden md:block">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Commission Électorale Indépendante</p>
            <p className="text-sm font-extrabold text-gray-800 tracking-tight">Election des Municipales</p>
          </div>
        </div>

        {/* Action en cours */}
        <div className="bg-orange-50 border border-orange-200 px-4 py-2 rounded-full">
          <span className="text-sm font-semibold text-[#E27D24] flex items-center gap-2">
            <span className="h-2 w-2 text-2xl rounded-full bg-[#E27D24] animate-pulse"></span>
            Saisie de Candidature • Élections Municipales
          </span>
        </div>

        {/* Profil de l'Agent connecté */}
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <p className="text-xs text-gray-400 font-medium">Agent de saisie</p>
            <p className="text-sm font-bold text-gray-800">{agentName}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-[#E27D24] text-white flex items-center justify-center font-bold shadow-md">
            {agentName.split(' ').map(n => n[0]).join('')}
          </div>
        </div>
      </header>
  </div>
}       