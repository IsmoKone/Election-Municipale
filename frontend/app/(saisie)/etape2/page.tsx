'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SaisieDossierCEI() {
  const [numeroDossier, setNumeroDossier] = useState('');

  // Exemple de données de session pour l'agent connecté
  const agentName = "Agent Saisie";

  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const handleNext = async (e: React.FormEvent) => {

    e.preventDefault();


    if (!numeroDossier.trim()) return;


    try {

      setLoading(true);
      setError('');


      const response = await fetch(
        `http://localhost:4000/dossiers/numero/${numeroDossier}`
      );


      if (!response.ok) {

        throw new Error(
          "Dossier introuvable"
        );

      }


      const dossier = await response.json();


      console.log(
        "Dossier trouvé :",
        dossier
      );


      // Passage à l'étape suivante
      router.push(
        `/etape3?id_dossier=${dossier.id_dossier}`
      );


    }
    catch (error: any) {

      setError(error.message);

    }
    finally {

      setLoading(false);

    }

  };

  const handleLogout = () => {
    console.log("Déconnexion de l'agent...");
    // Insère ici ta logique de déconnexion (ex: cookies, tokens, redirection)
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">


      {/* HEADER */}
      <header className="no-print bg-white border-b border-gray-200 shadow-sm px-6 py-4 flex items-center justify-between z-10">
        <div className="flex items-center space-x-4">
          <Image
            src="/logo cei.png"
            alt="Logo CEI - Commission Électorale Indépendante"
            width={80}
            height={80}
            priority
          />
          <div className="hidden md:block">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Commission Électorale Indépendante</p>
            <p className="text-sm font-extrabold text-gray-800 tracking-tight">Election des Municipales</p>
          </div>
        </div>

        <div className="hidden lg:block bg-orange-50 border border-orange-200 px-4 py-2 rounded-full">
          <span className="text-sm font-semibold text-[#E27D24] flex items-center gap-2">
            <span className="h-2 w-2 text-2xl rounded-full bg-[#E27D24] animate-pulse"></span>
            Saisie des Dossiers • Élections Municipales
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-bold text-gray-800">{agentName}</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-[#E27D24] text-white flex items-center justify-center font-bold shadow-md">
              {agentName.split(' ').map(n => n[0]).join('')}
            </div>
          </div>
          <div className="h-8 w-px bg-gray-200"></div>
          <button
            type="button"
            onClick={handleLogout}
            className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-150"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </header>

      {/* ZONE DE CONTENU CENTRAL (Prend toute la largeur et hauteur restante) */}
      <main className="flex-1 flex flex-col justify-center px-12 md:px-24 bg-white">

        <div className="w-full max-w-7xl mx-auto space-y-6">
          {/* Titre et instruction contextuelle */}
          <div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Recherche du dossier</h2>
            <p className="text-base text-gray-500 mt-1">
              Veuillez saisir le numéro de dossier pour accéder aux informations du candidat.
            </p>
          </div>
                {
                error && (

                  <p className="mt-4 text-red-500 font-bold">
                    {error}
                  </p>

                )
              }

          {/* FORMULAIRE SUR UNE SEULE LIGNE (Plein écran en largeur) */}
          <form onSubmit={handleNext} className="w-full">
            <div className="flex items-stretch w-full shadow-lg rounded-2xl overflow-hidden border-2 border-gray-200 focus-within:border-[#E27D24] transition-all bg-gray-50">

              {/* Libellé fixe/Icone optionnel à l'intérieur du champ */}
              <div className="hidden sm:flex items-center justify-center bg-gray-100 border-r border-gray-200 px-5 text-xl font-black uppercase tracking-wider text-gray-500 select-none">
                N° Dossier
              </div>

              {/* Champ de Saisie unique */}
              <input
                type="text"
                id="numeroDossier"
                name="numeroDossier"
                value={numeroDossier}
                onChange={(e) => setNumeroDossier(e.target.value)}
                placeholder="D-0098"
                required
                className="flex-1 px-6 py-5 bg-transparent font-mono text-2xl text-gray-800 placeholder-gray-400 focus:outline-none"
              />

              {/* Bouton Suivant Orange CEI fusionné sur la même ligne */}
              <button
                type="submit"
                disabled={loading}
                className="flex items-center space-x-3 px-10 bg-[#E27D24] hover:bg-[#c96919] text-white font-bold text-xl transition-all"
              >

                {
                  loading
                    ? "Recherche..."
                    : "Suivant"
                }


                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    d="M9 5l7 7-7 7"
                  />
                </svg>


              </button>

            </div>
          </form>
        </div>

      </main>

    </div>
  );
}