'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface DossierData {
  id_dossier: number;
  numeroDossier: string;

  region: string;
  id_region: number;

  circonscription: string;
  id_circon: number;

  quotaMax : number;

  intitule: string;

  groupementParti: string;
  id_parti: number;
}
interface CmjnColor {
  libelle: string;
  C: string;
  M: string;
  J: string;
  N: string;
  previewHex: string | null;
}

export default function DetailsDossierCEI() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  // 1. DONNÉES DYNAMIQUES
  const [dossier, setDossier] = useState<DossierData>({
    id_dossier: 0,

    numeroDossier: "",

    region: "",
    id_region: 0,

    circonscription: "",
    id_circon: 0,

    quotaMax : 0,

    intitule: "",

    groupementParti: "",
    id_parti: 0
  });

  const agentName = "agent Saisie";

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id_dossier = params.get("id_dossier");

    if (!id_dossier) {
      alert("Aucun identifiant de dossier trouvé.");
      router.push("/saisie/etape2");
      return;
    }

    const chargerDossier = async () => {
      try {
        const response = await fetch(
          `http://localhost:4000/dossiers/${id_dossier}`
        );

        if (!response.ok) {
          throw new Error("Dossier introuvable");
        }

        const d = await response.json();

        setDossier({
          id_dossier: d.id_dossier,

          numeroDossier: d.num_dossier,

          region: d.region?.lib_reg ?? "",
          id_region: d.region?.id_region ?? 0,

          circonscription: d.circonscription?.lib_circon ?? "",
          id_circon: d.circonscription?.id_circon ?? 0,

          quotaMax :
            d.circonscription?.quotaMax  ?? 0,

          intitule: d.intituleDoss,

          groupementParti: d.partiPolitique?.libParti ?? "",
          id_parti: d.partiPolitique?.id_parti ?? 0,
        });

        setLoading(false);
      } catch (err) {
        console.error(err);
        alert("Dossier introuvable");
        router.push("/etape2");
      }
    };

    chargerDossier();
  }, []);

  // 2. ÉTATS DU FORMULAIRE
  const [symbole, setSymbole] = useState('');
  const [sigle, setSigle] = useState('');

  const [couleurs, setCouleurs] = useState<{
    couleur1: CmjnColor;
    couleur2: CmjnColor;
    couleur3: CmjnColor;
  }>({
    couleur1: { libelle: '', C: '', M: '', J: '', N: '', previewHex: null },
    couleur2: { libelle: '', C: '', M: '', J: '', N: '', previewHex: null },
    couleur3: { libelle: '', C: '', M: '', J: '', N: '', previewHex: null },
  });

  // Tableau de configuration pour avoir des placeholders différents par couleur
  const configPlaceholders = [
    { key: 'couleur1', label: 'Couleur 1', exemple: 'Ex: Orange', defC: '0', defM: '50', defJ: '100', defN: '0' },
    { key: 'couleur2', label: 'Couleur 2', exemple: 'Ex: Blanc', defC: '0', defM: '0', defJ: '0', defN: '0' },
    { key: 'couleur3', label: 'Couleur 3', exemple: 'Ex: Vert', defC: '100', defM: '0', defJ: '50', defN: '0' }
  ] as const;

  // 3. CONVERSION DYNAMIQUE CMJN -> HEX POUR CHAQUE COULEUR
  const calculerHex = (cVal: string, mVal: string, jVal: string, nVal: string): string | null => {
    if (cVal === '' && mVal === '' && jVal === '' && nVal === '') {
      return null;
    }

    const c = parseInt(cVal || '0') / 100;
    const m = parseInt(mVal || '0') / 100;
    const j = parseInt(jVal || '0') / 100;
    const n = parseInt(nVal || '0') / 100;

    const r = Math.round(255 * (1 - c) * (1 - n));
    const g = Math.round(255 * (1 - m) * (1 - n));
    const b = Math.round(255 * (1 - j) * (1 - n));

    const toHex = (value: number) => {
      const hexVal = Math.max(0, Math.min(255, value)).toString(16);
      return hexVal.padStart(2, '0');
    };

    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };

  useEffect(() => {
    setCouleurs(prev => ({
      ...prev,
      couleur1: { ...prev.couleur1, previewHex: calculerHex(prev.couleur1.C, prev.couleur1.M, prev.couleur1.J, prev.couleur1.N) },
      couleur2: { ...prev.couleur2, previewHex: calculerHex(prev.couleur2.C, prev.couleur2.M, prev.couleur2.J, prev.couleur2.N) },
      couleur3: { ...prev.couleur3, previewHex: calculerHex(prev.couleur3.C, prev.couleur3.M, prev.couleur3.J, prev.couleur3.N) },
    }));
  }, [
    couleurs.couleur1.C, couleurs.couleur1.M, couleurs.couleur1.J, couleurs.couleur1.N,
    couleurs.couleur2.C, couleurs.couleur2.M, couleurs.couleur2.J, couleurs.couleur2.N,
    couleurs.couleur3.C, couleurs.couleur3.M, couleurs.couleur3.J, couleurs.couleur3.N
  ]);

  const handleLibelleChange = (key: keyof typeof couleurs, value: string) => {
    setCouleurs(prev => ({
      ...prev,
      [key]: { ...prev[key], libelle: value }
    }));
  };

  const handleCmjnChange = (key: keyof typeof couleurs, composante: 'C' | 'M' | 'J' | 'N', value: string) => {
    if (value === '' || (/^\d+$/.test(value) && parseInt(value) >= 0 && parseInt(value) <= 100)) {
      setCouleurs(prev => ({
        ...prev,
        [key]: { ...prev[key], [composante]: value }
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Empêche le rechargement de la page HTML

    // 1. Validation locale de la première couleur obligatoirement remplie
    const c1 = couleurs.couleur1;
    if (!c1 || !c1.libelle || c1.C === '' || c1.M === '' || c1.J === '' || c1.N === '') {
      alert("Veuillez remplir intégralement tous les champs de la Couleur 1 (Libellé et code CMJN).");
      return;
    }

    // 2. Structuration du Payload envoyé à NestJS
    const payload = {
      num_dossier: dossier.numeroDossier,
      intituleDoss: dossier.intitule,
      sigle: sigle,

      couleur1: couleurs.couleur1, // Envoi de l'objet couleur { libelle, C, M, J, N, previewHex }
      couleur2: couleurs.couleur2,
      couleur3: couleurs.couleur3,
    };

    try {
      // 3. Appel réseau vers le serveur NestJS (sur le port 4000)
      const response = await fetch(
        `http://localhost:4000/dossiers/${dossier.id_dossier}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Erreur");
      }

      console.log("Succès :", data);

      router.push(`/formulaire?id_dossier=${dossier.id_dossier}`);
    } catch (error) {
      console.error('Erreur lors de la communication avec NestJS :', error);
      alert('Impossible de joindre le serveur NestJS. Vérifiez qu\'il est bien lancé sur http://localhost:4000');
    }
  };

  function handleLogout(event: React.MouseEvent<HTMLButtonElement>): void {
    event.preventDefault();
    console.log("Déconnexion de l'agent :", agentName);
    router.push('/');
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Chargement...
      </div>
    );
  }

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

      {/* CONTENEUR PRINCIPAL EN GRILLE */}
      <main className="flex-1 w-full pt-12 px-6 md:px-12 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* 1. BLOC GAUCHE : RECAPITULATIF */}
        <section className="lg:col-span-4 w-full bg-white border border-gray-200 rounded-2xl p-6 shadow-sm sticky top-24">
          <div className="border-b border-gray-100 pb-3 mb-5">
            <h2 className="text-base font-black text-gray-900 tracking-tight uppercase flex items-center gap-2">
              <svg className="w-5 h-5 text-[#E27D24]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Récapitulatif
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">N° Dossier</label>
              <div className="px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl font-mono font-bold text-gray-700 text-sm overflow-hidden text-ellipsis whitespace-nowrap">{dossier.numeroDossier}</div>
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">Région</label>
              <div className="px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold text-gray-700">{dossier.region}</div>
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">Nombre de Conseillers</label>
              <div className="px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold text-gray-700">{dossier.quotaMax }</div>
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">Circonscription</label>
              <div className="px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold text-gray-700">{dossier.circonscription}</div>
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">Intitulé du scrutin</label>
              <div className="px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold text-gray-700">{dossier.intitule}</div>
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">Groupement / Parti Politique</label>
              <div className="px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold text-gray-700">{dossier.groupementParti}</div>
            </div>
          </div>
        </section>

        {/* 2. BLOC DROITE : FORMULAIRE DE SAISIE */}
        <section className="lg:col-span-8 w-full bg-white border border-gray-200 rounded-2xl p-6 shadow-md">
          <div className="border-b border-gray-100 pb-3 mb-6">
            <h2 className="text-base font-black text-gray-900 tracking-tight uppercase flex items-center gap-2">
              <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Veuillez renseigner ces champs
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Symbole & Sigle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="symbole" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">Symbole</label>
                <input
                  type="text"
                  id="symbole"
                  value={symbole}
                  onChange={(e) => setSymbole(e.target.value)}
                  placeholder="Ex: Éléphant, Balance..."
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-sm text-gray-800 transition-all focus:outline-none focus:border-[#E27D24] focus:bg-white"
                />
              </div>
              <div>
                <label htmlFor="sigle" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">Sigle</label>
                <input
                  type="text"
                  id="sigle"
                  value={sigle}
                  onChange={(e) => setSigle(e.target.value)}
                  placeholder="Ex: PDCI, RHDP, PPA-CI..."
                  className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-sm text-gray-800 transition-all focus:outline-none focus:border-[#E27D24] focus:bg-white"
                />
              </div>
            </div>

            {/* TROIS CONFIGURATIONS DE COULEURS INDÉPENDANTES ET ALIGNÉES */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">

              {configPlaceholders.map((config, index) => {
                const colorKey = config.key;
                const isRequired = colorKey === 'couleur1';

                return (
                  <div key={colorKey} className="bg-gray-50/50 p-4 border border-gray-200 rounded-2xl space-y-4">
                    <div className="border-b border-gray-100 pb-1.5">
                      <span className="text-xs font-black uppercase text-gray-700 tracking-wide">
                        {config.label} {isRequired && <span className="text-red-500">*</span>}
                      </span>
                    </div>

                    {/* Libellé textuel de la couleur */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">
                        Nom / Libellé {isRequired && <span className="text-red-500">*</span>}
                      </label>
                      <input
                        type="text"
                        value={couleurs[colorKey].libelle}
                        onChange={(e) => handleLibelleChange(colorKey, e.target.value)}
                        placeholder={config.exemple}
                        required={isRequired}
                        className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs text-gray-800 transition-all focus:outline-none focus:border-[#E27D24]"
                      />
                    </div>

                    {/* Inputs CMJN individuels */}
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold uppercase text-gray-500">
                        Code CMJN (%) {isRequired && <span className="text-red-500">*</span>}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {(['C', 'M', 'J', 'N'] as const).map((lettre) => {
                          // Attribution d'un placeholder CMJN indicatif propre à l'exemple de couleur du bloc
                          let placeholderCmjn = '0';
                          if (lettre === 'C') placeholderCmjn = config.defC;
                          if (lettre === 'M') placeholderCmjn = config.defM;
                          if (lettre === 'J') placeholderCmjn = config.defJ;
                          if (lettre === 'N') placeholderCmjn = config.defN;

                          return (
                            <div key={lettre} className="flex items-center space-x-1.5 bg-white border border-gray-300 rounded-xl px-2 py-1.5 focus-within:border-[#E27D24] transition-all">
                              <span className="font-mono font-black text-xs text-gray-400 select-none">{lettre}:</span>
                              <input
                                type="text"
                                maxLength={3}
                                value={couleurs[colorKey][lettre]}
                                onChange={(e) => handleCmjnChange(colorKey, lettre, e.target.value)}
                                placeholder={placeholderCmjn}
                                required={isRequired}
                                className="w-full bg-transparent font-mono text-xs text-gray-800 focus:outline-none text-right"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Zone d'aperçu dédiée à cette couleur */}
                    <div className="pt-1">
                      {couleurs[colorKey].previewHex ? (
                        <div className="flex items-center space-x-2.5 bg-white border border-gray-200 p-2 rounded-xl shadow-sm">
                          <div
                            className="h-8 w-8 rounded-full border border-gray-300 shadow-inner flex-shrink-0"
                            style={{ backgroundColor: couleurs[colorKey].previewHex || undefined }}
                          />
                          <div className="flex flex-col min-w-0">
                            <span className="text-[9px] font-bold uppercase text-gray-400 truncate">Aperçu</span>
                            <span className="text-[11px] font-mono font-bold text-gray-700 uppercase truncate">{couleurs[colorKey].previewHex}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="text-[10px] text-gray-400 italic text-center py-2.5 bg-white border border-dashed border-gray-200 rounded-xl">
                          Indisponible
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

            </div>

            {/* ACTION BUTTONS */}
            <div className="flex items-center justify-between pt-5 border-t border-gray-100 gap-4">
              <Link
                href="/etape2"
                className="flex items-center space-x-2 px-6 py-3 border-2 border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all active:scale-[0.98] text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                <span>Retour</span>
              </Link>
              <button
                type="submit"
                className="px-12 py-3 bg-[#E27D24] hover:bg-[#c96919] text-white font-bold rounded-xl transition-all shadow-md shadow-orange-600/10 active:scale-[0.98] text-sm flex items-center space-x-2 group text-center"
              >
                <span>Suivant</span>
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </form>
        </section>

      </main>
    </div>
  );
}