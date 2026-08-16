'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function SaisieDossierCEI() {
  const router = useRouter();

  const [numeroDossier, setNumeroDossier] = useState('');
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState('');
  const [success, setSuccess] = useState('');

  // Modale d'attente
  const [showLoadingModal, setShowLoadingModal] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dossierEnCours, setDossierEnCours] = useState('');

  const agentName = 'Alhssane F. Bah';

  /**
   * RECHERCHE DU DOSSIER
   */
  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault();

    setErreur('');
    setSuccess('');

    const numero = numeroDossier.trim();

    if (!numero) {
      setErreur('Veuillez saisir un numéro de dossier.');
      return;
    }

    try {
      setLoading(true);

      console.log('Recherche du dossier :', numero);

      /**
       * Recherche du dossier par son numéro
       */
      const response = await fetch(
        `http://localhost:4000/dossiers/numero/${encodeURIComponent(numero)}`
      );

      /**
       * On récupère d'abord le texte
       */
      const text = await response.text();

      console.log(
        'Réponse backend :',
        response.status,
        text
      );

      let data: any = null;

      if (text) {
        try {
          data = JSON.parse(text);
        } catch {
          console.error(
            'Réponse non JSON reçue :',
            text
          );
        }
      }

      /**
       * DOSSIER INTROUVABLE
       */
      if (!response.ok) {
        setErreur(
          data?.message ||
            'Aucun dossier ne correspond à ce numéro. Vérifiez le numéro saisi.'
        );
        return;
      }

      /**
       * DOSSIER TROUVÉ
       */
      console.log('Dossier trouvé :', data);

      /**
       * Vérification de la numérisation
       */
      const dejaNumerise =
        data?.dejaNumerise === true ||
        data?.estNumerise === true ||
        data?.dossierDejaNumerise === true ||
        data?.numerisationTerminee === true;

      /**
       * DOSSIER DÉJÀ NUMÉRISÉ
       */
      if (dejaNumerise) {
        setErreur(
          'Ce dossier a déjà été entièrement numérisé. Il ne peut pas être numérisé une seconde fois.'
        );
        return;
      }

      /**
       * DOSSIER DISPONIBLE
       */
      const numeroDossierTrouve =
        data?.num_dossier || numero;

      setSuccess(
        `Le dossier ${numeroDossierTrouve} a été trouvé avec succès.`
      );

      /**
       * Préparation de la modale d'attente
       */
      setDossierEnCours(numeroDossierTrouve);
      setProgress(0);
      setShowLoadingModal(true);

    } catch (error) {
      console.error(
        'Erreur lors de la recherche du dossier :',
        error
      );

      setErreur(
        'Impossible de contacter le serveur. Vérifiez que le backend est démarré.'
      );
    } finally {
      setLoading(false);
    }
  };

  /**
   * MODALE D'ATTENTE
   *
   * Après 5 secondes :
   * → navigation automatique vers la page de numérisation
   */
  useEffect(() => {
    if (!showLoadingModal || !dossierEnCours) {
      return;
    }

    setProgress(0);

    // Progression pendant 5 secondes
    const interval = setInterval(() => {
      setProgress((previous) => {
        const next = previous + 2;

        if (next >= 100) {
          clearInterval(interval);
          return 100;
        }

        return next;
      });
    }, 500);

    // Navigation après exactement 5 secondes
    const timeout = setTimeout(() => {
      router.push(
        `/numerisation?numeroDossier=${encodeURIComponent(
          dossierEnCours
        )}`
      );
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [showLoadingModal, dossierEnCours, router]);

  /**
   * DÉCONNEXION
   */
  const handleLogout = () => {
    console.log('Déconnexion de l’agent...');

    sessionStorage.clear();
    localStorage.removeItem('token');

    router.replace('/');
  };

  /**
   * INITIALES DE L'AGENT
   */
  const initials = agentName
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">

      {/* ================= HEADER ================= */}

      <header className="no-print bg-white border-b border-gray-200 shadow-sm px-6 py-4 flex items-center justify-between z-10">

        {/* LOGO */}

        <div className="flex items-center space-x-4">

          <Image
            src="/logo cei.png"
            alt="Logo CEI - Commission Électorale Indépendante"
            width={80}
            height={80}
            priority
          />

          <div className="hidden md:block">

            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Commission Électorale Indépendante
            </p>

            <p className="text-sm font-extrabold text-gray-800 tracking-tight">
              Élection des Municipales
            </p>

          </div>

        </div>

        {/* BADGE */}

        <div className="hidden lg:block bg-orange-50 border border-orange-200 px-4 py-2 rounded-full">

          <span className="text-sm font-semibold text-[#E27D24] flex items-center gap-2">

            <span className="h-2 w-2 rounded-full bg-[#E27D24] animate-pulse" />

            Numérisation des dossiers

          </span>

        </div>

        {/* AGENT */}

        <div className="flex items-center space-x-4">

          <div className="flex items-center space-x-3">

            <div className="text-right">

              <p className="text-sm font-bold text-gray-800">
                {agentName}
              </p>

              <p className="text-xs text-gray-400">
                Agent de numérisation
              </p>

            </div>

            <div className="h-10 w-10 rounded-full bg-[#E27D24] text-white flex items-center justify-center font-bold shadow-md">
              {initials}
            </div>

          </div>

          <div className="h-8 w-px bg-gray-200" />

          <button
            type="button"
            onClick={handleLogout}
            className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-150"
            title="Déconnexion"
          >

            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >

              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />

            </svg>

          </button>

        </div>

      </header>

      {/* ================= CONTENU ================= */}

      <main className="flex-1 flex flex-col justify-center px-6 md:px-24 bg-white">

        <div className="w-full max-w-7xl mx-auto space-y-8">

          {/* TITRE */}

          <div>

            <div className="flex items-center gap-3 mb-3">

              <div className="h-11 w-11 rounded-xl bg-orange-100 flex items-center justify-center">

                <svg
                  className="w-6 h-6 text-[#E27D24]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >

                  <circle
                    cx="11"
                    cy="11"
                    r="7"
                  />

                  <path
                    strokeLinecap="round"
                    d="m20 20-4-4"
                  />

                </svg>

              </div>

              <h2 className="text-3xl font-black text-gray-900 tracking-tight">
                Recherche du dossier
              </h2>

            </div>

            <p className="text-base text-gray-500">
              Veuillez saisir le numéro du dossier pour accéder à la
              numérisation des pièces.
            </p>

          </div>

          {/* MESSAGE ERREUR */}

          {erreur && (

            <div className="w-full bg-red-50 border border-red-200 rounded-2xl p-5 flex items-start gap-4 shadow-sm">

              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">

                <svg
                  className="w-5 h-5 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />

                </svg>

              </div>

              <div>

                <p className="font-bold text-red-800">
                  Impossible d'accéder au dossier
                </p>

                <p className="text-sm text-red-600 mt-1">
                  {erreur}
                </p>

              </div>

            </div>

          )}

          {/* MESSAGE SUCCÈS */}

          {success && (

            <div className="w-full bg-green-50 border border-green-200 rounded-2xl p-5 flex items-start gap-4 shadow-sm">

              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">

                <svg
                  className="w-5 h-5 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m5 12 4 4L19 7"
                  />

                </svg>

              </div>

              <div>

                <p className="font-bold text-green-800">
                  Dossier trouvé
                </p>

                <p className="text-sm text-green-600 mt-1">
                  {success}
                </p>

              </div>

            </div>

          )}

          {/* FORMULAIRE */}

          <form
            onSubmit={handleNext}
            className="w-full"
          >

            <div className="flex items-stretch w-full shadow-lg rounded-2xl overflow-hidden border-2 border-gray-200 focus-within:border-[#E27D24] transition-all bg-gray-50">

              {/* LABEL */}

              <div className="hidden sm:flex items-center justify-center bg-gray-100 border-r border-gray-200 px-7 text-xl font-black uppercase tracking-wider text-gray-500 select-none">
                N° Dossier
              </div>

              {/* INPUT */}

              <input
                type="text"
                id="numeroDossier"
                name="numeroDossier"
                value={numeroDossier}
                onChange={(e) => {
                  setNumeroDossier(e.target.value);
                  setErreur('');
                  setSuccess('');
                }}
                placeholder="D-0098"
                required
                disabled={loading}
                autoComplete="off"
                className="flex-1 min-w-0 px-6 py-5 bg-transparent font-mono text-2xl text-gray-800 placeholder-gray-400 focus:outline-none disabled:opacity-50"
              />

              {/* BOUTON */}

              <button
                type="submit"
                disabled={loading || !numeroDossier.trim()}
                className="flex items-center justify-center gap-3 px-10 bg-[#E27D24] hover:bg-[#c96919] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold text-xl transition-all duration-200 active:scale-[0.99]"
              >

                {loading ? (

                  <>
                    <svg
                      className="w-6 h-6 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                    >

                      <circle
                        className="opacity-30"
                        cx="12"
                        cy="12"
                        r="9"
                        stroke="currentColor"
                        strokeWidth="3"
                      />

                      <path
                        className="opacity-90"
                        fill="currentColor"
                        d="M21 12a9 9 0 0 0-9 9v-3a6 6 0 0 0 6-6h3Z"
                      />

                    </svg>

                    <span>
                      Recherche...
                    </span>
                  </>

                ) : (

                  <>
                    <span>
                      Suivant
                    </span>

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
                  </>

                )}

              </button>

            </div>

          </form>

          {/* INFORMATION */}

          <div className="flex items-center gap-3 text-sm text-gray-400">

            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >

              <circle
                cx="12"
                cy="12"
                r="9"
              />

              <path
                strokeLinecap="round"
                d="M12 11v5"
              />

              <path
                strokeLinecap="round"
                d="M12 8h.01"
              />

            </svg>

            <span>
              Le système vérifiera automatiquement si le dossier existe
              et s'il peut être numérisé.
            </span>

          </div>

        </div>

      </main>

      {/* ========================================================= */}
      {/* MODALE D'ATTENTE - 5 SECONDES */}
      {/* ========================================================= */}

      {showLoadingModal && (

        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">

          {/* FOND */}

          <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-md" />

          {/* MODALE */}

          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden">

            {/* PARTIE SUPÉRIEURE */}

            <div className="px-8 pt-8 pb-6 text-center">

              {/* ICÔNE */}

              <div className="mx-auto mb-6 h-20 w-20 rounded-full bg-orange-50 flex items-center justify-center">

                <div className="h-14 w-14 rounded-full border-4 border-orange-100 border-t-[#E27D24] animate-spin" />

              </div>

              {/* TITRE */}

              <h2 className="text-2xl font-black text-slate-900">
                Préparation du dossier
              </h2>

              {/* MESSAGE */}

              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                Le dossier{' '}
                <span className="font-bold text-[#E27D24]">
                  {dossierEnCours}
                </span>{' '}
                a été trouvé.
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Préparation de l'espace de numérisation...
              </p>

            </div>

            {/* PROGRESSION */}

            <div className="px-8 pb-8">

              <div className="flex items-center justify-between mb-2">

                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Chargement
                </span>

                <span className="text-sm font-black text-[#E27D24]">
                  {progress}%
                </span>

              </div>

              {/* BARRE */}

              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">

                <div
                  className="h-full bg-gradient-to-r from-[#E27D24] to-orange-400 rounded-full transition-all duration-100 ease-linear"
                  style={{
                    width: `${progress}%`,
                  }}
                />

              </div>

              {/* TEXTE */}

              <div className="flex items-center justify-center gap-2 mt-5 text-xs text-slate-400">

                <span className="h-2 w-2 rounded-full bg-[#E27D24] animate-pulse" />

                <span>
                  Veuillez patienter quelques secondes...
                </span>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}