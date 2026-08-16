// export default function verification() {
//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col font-sans"> 
//     <h1>Vérification du Dossier</h1>
//     <div>
//       <p>Contenu de la page de vérification du dossier.</p>
//     </div>
//     </div>
//     )
//   }
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  CheckCircle, 
  AlertTriangle, 
  ArrowLeft, 
  ArrowRight, 
  Layers, 
  Users, 
  FileText, 
  Eye, 
  Search, 
  Building, 
  Flag, 
  Calendar, 
  MapPin, 
  User, 
  ShieldCheck,
  ClipboardCheck,
  Check,
  X
} from 'lucide-react';

// --- INTERFACES & TYPES ---
interface PieceNumerisee {
  id: string;
  label: string;
  isUploaded: boolean;
  dateEtablissement?: string;
  lieuEtablissement?: string;
  fileUrl?: string;
}

interface ConseillerData {
  orderNumber: number;
  nom: string;
  prenom: string;
  dateNaissance: string;
  lieuNaissance: string;
  adressePostale: string;
  numeroCNI: string;
  // Filiation
  pereNom: string;
  perePrenom: string;
  mereNom: string;
  merePrenom: string;
  mereDateNaissance: string;
  mereLieuNaissance: string;
  pereDateNaissance: string;
  pereLieuNaissance: string;
  // Pièces
  pieces: PieceNumerisee[];
}

export default function VerificationDossierPage() {
  // 1. INFORMATIONS GLOBALES DU DOSSIER (Simulées)
  const [dossierGlobal] = useState({
    numeroDossier: "CEI-SEN-2026-0894",
    region: "Lagunes",
    circonscription: "Abidjan Ville",
    partiPolitique: "Rassemblement des Démocrates",
    sigle: "RDD",
    intitule: "Liste pour les Élections Senatoriales",
    symboleUrl: "https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=150&auto=format&fit=crop",
    totalConseillers: 65
  });

  // 2. SIMULATION DES DONNÉES DES CONSEILLERS (Générateur dynamique pour l'exemple de 1 à 65)
  const genererConseillerDummy = (num: number): ConseillerData => ({
    orderNumber: num,
    nom: num === 1 ? "KONE" : `Candidat ${num}`,
    prenom: num === 1 ? "Issa" : `Prénom ${num}`,
    dateNaissance: "12/04/1988",
    lieuNaissance: "Abidjan",
    adressePostale: "01 BP 2544 Abidjan 01",
    numeroCNI: `CI000${100000 + num}`,
    pereNom: "KONE",
    perePrenom: "Moustapha",
    pereDateNaissance: "05/02/1955",
    pereLieuNaissance: "Bouaké",
    mereNom: "TRAORE",
    merePrenom: "Aminata",
    mereDateNaissance: "20/09/1962",
    mereLieuNaissance: "Korhogo",
    pieces: [
      { id: 'extrait', label: "Extrait d'acte de naissance", isUploaded: true, dateEtablissement: "15/01/2026", lieuEtablissement: "Mairie d'Abobo", fileUrl: "https://images.unsplash.com/photo-1568667256549-094345857637" },
      { id: 'certif_nat', label: "Certificat de nationalité", isUploaded: true, dateEtablissement: "22/01/2026", lieuEtablissement: "Tribunal du Plateau", fileUrl: "https://images.unsplash.com/photo-1568667256549-094345857637" },
      { id: 'casier_jud', label: "Casier judiciaire", isUploaded: true, dateEtablissement: "10/02/2026", lieuEtablissement: "Casier Judiciaire Central", fileUrl: "https://images.unsplash.com/photo-1568667256549-094345857637" },
      { id: 'fiscal', label: "Attestation de régularité fiscale", isUploaded: true, dateEtablissement: "02/02/2026", lieuEtablissement: "DGE Plateau", fileUrl: "https://images.unsplash.com/photo-1568667256549-094345857637" },
      { id: 'residence', label: "Certificat de résidence", isUploaded: true, dateEtablissement: "18/01/2026", lieuEtablissement: "Commissariat 22ème Arr.", fileUrl: "https://images.unsplash.com/photo-1568667256549-094345857637" },
      { id: 'candidature', label: "Déclaration de candidature", isUploaded: true, dateEtablissement: "25/02/2026", lieuEtablissement: "Siège RDD", fileUrl: "https://images.unsplash.com/photo-1568667256549-094345857637" },
      { id: 'investiture', label: "Lettre d'investiture des 65 conseillers", isUploaded: true, dateEtablissement: "20/02/2026", lieuEtablissement: "Secrétariat Général Parti", fileUrl: "https://images.unsplash.com/photo-1568667256549-094345857637" },
    ]
  });

  // 3. ÉTATS DE NAVIGATION ET VALIDATION
  const [currentOrder, setCurrentOrder] = useState<number>(1);
  const [searchOrderInput, setSearchOrderInput] = useState<string>("");
  const [previewFileUrl, setPreviewFileUrl] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string>("");
  
  // Tableau de suivi des conseillers validés ou rejetés pour reporting final
  const [statutValidation, setStatutValidation] = useState<Record<number, 'valide' | 'rejete'>>({});

  const conseillerActuel = genererConseillerDummy(currentOrder);
  const agentName = "Alhssane F. Bah";

  // Navigation
  const handleNext = () => {
    if (currentOrder < dossierGlobal.totalConseillers) {
      setCurrentOrder(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentOrder > 1) {
      setCurrentOrder(prev => prev - 1);
    }
  };

  const handleSearchOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(searchOrderInput, 10);
    if (num >= 1 && num <= dossierGlobal.totalConseillers) {
      setCurrentOrder(num);
      setSearchOrderInput("");
    } else {
      alert(`Veuillez entrer un numéro d'ordre valide entre 1 et ${dossierGlobal.totalConseillers}`);
    }
  };

  const marquerConseiller = (statut: 'valide' | 'rejete') => {
    setStatutValidation(prev => ({ ...prev, [currentOrder]: statut }));
    if (currentOrder < dossierGlobal.totalConseillers) {
      handleNext();
    } else {
      alert("Fin de l'examen des 65 conseillers. Veuillez transmettre le rapport de conformité global.");
    }
  };

  const handleLogout: React.MouseEventHandler<HTMLButtonElement> = () => {
    alert('Déconnexion non implémentée.');
  };

  return (
    <div className="min-h-screen bg-slate-100 pt-24 px-4 pb-12 flex flex-col items-center font-sans">
      
      {/* ================= HEADER OFFICIAL ================= */}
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
                Création de Dossier • Élections Municipales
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

      <div className="w-full max-w-7xl space-y-6">

        {/* ================= CARD 1 : INFORMATIONS DU DOSSIER EN COURS ================= */}
        <section className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
          <div className="bg-slate-800 text-white px-6 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Building className="w-5 h-5 text-orange-400" />
              <h2 className="text-xs font-bold uppercase tracking-wider">
                Métadonnées Spécifiées du Dossier : <span className="text-orange-400 font-mono text-sm">{dossierGlobal.numeroDossier}</span>
              </h2>
            </div>
            <span className="text-[11px] bg-slate-700 px-3 py-1 rounded-full text-slate-300 font-semibold">
              Scrutin Majeur / Sénatorial
            </span>
          </div>
          
          <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-50/50">
            <div className="space-y-3 col-span-1 md:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                <p className="text-[10px] uppercase font-bold text-slate-400">Région Administrative</p>
                <p className="text-xs font-bold text-slate-800">{dossierGlobal.region}</p>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                <p className="text-[10px] uppercase font-bold text-slate-400">Circonscription Électorale</p>
                <p className="text-xs font-bold text-slate-800">{dossierGlobal.circonscription}</p>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                <p className="text-[10px] uppercase font-bold text-slate-400">Parti Politique / Groupement</p>
                <p className="text-xs font-bold text-slate-800 flex items-center gap-2">
                  <Flag className="w-3.5 h-3.5 text-orange-500" />
                  {dossierGlobal.partiPolitique} <span className="text-slate-400 font-mono">({dossierGlobal.sigle})</span>
                </p>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm col-span-1 sm:col-span-2 md:col-span-3">
                <p className="text-[10px] uppercase font-bold text-slate-400">Intitulé Officiel du Dossier</p>
                <p className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-500" />
                  {dossierGlobal.intitule}
                </p>
              </div>
            </div>

            {/* Symbole graphique */}
            <div className="flex flex-col items-center justify-center bg-white p-3 rounded-lg border border-slate-200 shadow-sm text-center">
              <p className="text-[10px] uppercase font-bold text-slate-400 mb-2">Symbole de la liste</p>
              <div className="relative w-14 h-14 bg-slate-100 border border-slate-200 rounded overflow-hidden">
                <img src={dossierGlobal.symboleUrl} alt="Symbole officiel" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>
        </section>

        {/* ================= PILOTAGE DES 65 CONSEILLERS ================= */}
        <section className="bg-white rounded-xl shadow-md border border-slate-200 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-blue-600 text-white rounded-xl p-3 flex items-center gap-3 shadow-md shadow-blue-100">
              <Users className="w-6 h-6" />
              <div>
                <p className="text-[10px] uppercase font-bold text-blue-100 leading-none">Conseiller en cours d'examen</p>
                <p className="text-xl font-black">{String(currentOrder).padStart(2, '0')} <span className="text-xs font-normal text-blue-200">/ {dossierGlobal.totalConseillers}</span></p>
              </div>
            </div>

            {/* Navigation rapide */}
            <div className="flex gap-1.5">
              <button 
                onClick={handlePrev} 
                disabled={currentOrder === 1}
                className="p-2 border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition"
              >
                <ArrowLeft className="w-5 h-5 text-slate-700" />
              </button>
              <button 
                onClick={handleNext} 
                disabled={currentOrder === dossierGlobal.totalConseillers}
                className="p-2 border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition"
              >
                <ArrowRight className="w-5 h-5 text-slate-700" />
              </button>
            </div>

            {/* Statut de validation visuel pour le conseiller courant */}
            {statutValidation[currentOrder] ? (
              <div className={`flex items-center gap-1 text-xs font-bold uppercase px-3 py-1.5 rounded-full ${
                statutValidation[currentOrder] === 'valide' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }`}>
                {statutValidation[currentOrder] === 'valide' ? <Check className="w-4 h-4"/> : <X className="w-4 h-4"/>}
                {statutValidation[currentOrder] === 'valide' ? 'Marqué Conforme' : 'Marqué Non Conforme'}
              </div>
            ) : (
              <div className="text-xs bg-amber-50 text-amber-700 border border-amber-200 font-bold uppercase px-3 py-1.5 rounded-full flex items-center gap-1 animate-pulse">
                <AlertTriangle className="w-4 h-4" /> En attente de décision
              </div>
            )}
          </div>

          {/* Recherche directe par n° d'ordre */}
          <form onSubmit={handleSearchOrder} className="flex items-center gap-2">
            <label className="text-xs font-bold text-slate-500 whitespace-nowrap">Aller au N° d'ordre :</label>
            <div className="relative">
              <input 
                type="number" 
                min="1" 
                max="65"
                placeholder="Ex: 42"
                value={searchOrderInput}
                onChange={(e) => setSearchOrderInput(e.target.value)}
                className="w-24 border border-slate-300 rounded-lg pl-3 pr-8 py-1.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button type="submit" className="absolute right-2 top-2.5 text-slate-400 hover:text-blue-600">
                <Search className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </section>

        {/* ================= DOUBLE COLONNE : CONTENU DU CONSEILLER VS APERÇU NUMÉRISATION ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* COLONNE GAUCHE : DOSSIER DU CONSEILLER (8/12) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* BLOC ÉTAT CIVIL & IDENTITÉ */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
              <div className="bg-blue-900 text-white px-5 py-2.5 flex items-center gap-2">
                <User className="w-4 h-4 text-blue-300" />
                <h3 className="text-xs font-bold uppercase tracking-wider">État Civil & Pièce d'Identité National</h3>
              </div>
              
              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Nom de famille</p>
                  <p className="text-sm font-black text-slate-800 bg-slate-50 p-2 rounded border border-slate-100">{conseillerActuel.nom}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Tous les Prénoms</p>
                  <p className="text-sm font-bold text-slate-800 bg-slate-50 p-2 rounded border border-slate-100">{conseillerActuel.prenom}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">N° d'ordre Vérifié</p>
                  <p className="text-sm font-mono font-black text-blue-700 bg-blue-50 p-2 rounded border border-blue-100">N° {String(conseillerActuel.orderNumber).padStart(2, '0')}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Date de Naissance</p>
                  <p className="text-xs font-bold text-slate-800 bg-slate-50 p-2 rounded border border-slate-100 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" /> {conseillerActuel.dateNaissance}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Lieu de Naissance</p>
                  <p className="text-xs font-bold text-slate-800 bg-slate-50 p-2 rounded border border-slate-100 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {conseillerActuel.lieuNaissance}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">N° de CNI / Titre d'Identité</p>
                  <p className="text-xs font-mono font-bold text-slate-800 bg-slate-50 p-2 rounded border border-slate-100">{conseillerActuel.numeroCNI}</p>
                </div>
                <div className="sm:col-span-2 md:col-span-3">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Adresse Postale & Domicile</p>
                  <p className="text-xs font-medium text-slate-800 bg-slate-50 p-2 rounded border border-slate-100">{conseillerActuel.adressePostale}</p>
                </div>
              </div>
            </div>

            {/* BLOC FILIATION PARENTALE (PÈRE ET MÈRE) */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
              <div className="bg-slate-700 text-white px-5 py-2.5 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-slate-300" />
                <h3 className="text-xs font-bold uppercase tracking-wider">Filiation Parentale Obligatoire</h3>
              </div>
              
              <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Section Père */}
                <div className="border border-slate-100 bg-slate-50/40 p-4 rounded-xl space-y-3">
                  <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-wide border-b pb-1">Informations du Père</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-[9px] uppercase font-bold text-slate-400">Nom du Père</p>
                      <p className="text-xs font-bold text-slate-800">{conseillerActuel.pereNom}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase font-bold text-slate-400">Prénom du Père</p>
                      <p className="text-xs font-bold text-slate-800">{conseillerActuel.perePrenom}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[9px] uppercase font-bold text-slate-400">Né le / À</p>
                      <p className="text-xs font-medium text-slate-700">{conseillerActuel.pereDateNaissance} à {conseillerActuel.pereLieuNaissance}</p>
                    </div>
                  </div>
                </div>

                {/* Section Mère */}
                <div className="border border-slate-100 bg-slate-50/40 p-4 rounded-xl space-y-3">
                  <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-wide border-b pb-1">Informations de la Mère</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-[9px] uppercase font-bold text-slate-400">Nom de jeune fille</p>
                      <p className="text-xs font-bold text-slate-800">{conseillerActuel.mereNom}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase font-bold text-slate-400">Prénom de la Mère</p>
                      <p className="text-xs font-bold text-slate-800">{conseillerActuel.merePrenom}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[9px] uppercase font-bold text-slate-400">Née le / À</p>
                      <p className="text-xs font-medium text-slate-700">{conseillerActuel.mereDateNaissance} à {conseillerActuel.mereLieuNaissance}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* BLOC ANALYSE DES PIÈCES NUMÉRISÉES AVEC MÉTADONNÉES */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
              <div className="bg-slate-800 text-white px-5 py-3 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-orange-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider">Contrôle de la Nomenclature des Pièces Justificatives</h3>
                </div>
                <span className="text-[10px] bg-slate-700 text-emerald-400 font-mono font-bold px-2 py-0.5 rounded">
                  Légalisation requise
                </span>
              </div>

              <div className="p-4 divide-y divide-slate-100">
                {conseillerActuel.pieces.map((piece) => (
                  <div key={piece.id} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 first:pt-0 last:pb-0">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className={`p-1.5 rounded mt-0.5 ${piece.isUploaded ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                        <CheckCircle className="w-4 h-4" />
                      </div>
                      <div className="overflow-hidden">
                        <span className="text-xs font-bold text-slate-700 block truncate">{piece.label}</span>
                        {piece.isUploaded && (
                          <div className="flex flex-wrap gap-x-3 text-[10px] text-slate-400 mt-0.5">
                            <span className="flex items-center gap-0.5"><Calendar className="w-3 h-3"/> Établi le : <b className="text-slate-600">{piece.dateEtablissement}</b></span>
                            <span className="flex items-center gap-0.5"><MapPin className="w-3 h-3"/> Lieu : <b className="text-slate-600">{piece.lieuEtablissement}</b></span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-end">
                      {piece.isUploaded && piece.fileUrl ? (
                        <button
                          type="button"
                          onClick={() => {
                            setPreviewFileUrl(piece.fileUrl || null);
                            setPreviewTitle(piece.label);
                          }}
                          className="text-[11px] font-bold bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg hover:bg-blue-600 hover:text-white hover:border-blue-600 transition flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Ouvrir l'aperçu</span>
                        </button>
                      ) : (
                        <span className="text-[11px] font-bold text-red-500 bg-red-50 px-2 py-1 rounded">Pièce manquante</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ACTIONS FINALES BAS DE CONSEILLER */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row gap-3 justify-between items-center">
              <div className="text-center sm:text-left">
                <p className="text-xs font-bold text-slate-700">Avez-vous audité l'intégralité du Conseiller N° {String(currentOrder).padStart(2, '0')} ?</p>
                <p className="text-[11px] text-slate-400">Votre choix mettra à jour le registre d'intégrité de la CEI.</p>
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => marquerConseiller('rejete')}
                  className="flex-1 sm:flex-none bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center justify-center gap-2"
                >
                  <X className="w-4 h-4" />  REJETÉ LE DOSSIER
                </button>
                <button
                  type="button"
                  onClick={() => marquerConseiller('valide')}
                  className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md shadow-emerald-100 transition flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" /> VALIDER LE DOSSIER
                </button>
              </div>
            </div>

          </div>

          {/* COLONNE DROITE : VISIONNEUSE DE DOCUMENT EMBEDDED (4/12) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="border border-slate-200 rounded-xl bg-white shadow-md overflow-hidden flex flex-col">
              <div className="bg-slate-900 text-white px-4 py-3 border-b border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider block text-center truncate">
                  {previewFileUrl ? `Aperçu : ${previewTitle}` : "Écran de Justificatifs Actif"}
                </span>
              </div>

              <div className="p-4 flex flex-col items-center justify-center bg-slate-950 min-h-112.5 relative">
                {previewFileUrl ? (
                  <div className="w-full h-full flex flex-col justify-center items-center space-y-3">
                    <div className="relative w-full h-95 border border-slate-800 rounded bg-black overflow-hidden shadow-inner">
                      <img 
                        src={previewFileUrl} 
                        alt="Document numérisé à valider" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex justify-between items-center w-full bg-slate-900 border border-slate-800 rounded p-2 text-slate-300">
                      <p className="text-[10px] font-mono tracking-wide">Rendu de numérisation brut</p>
                      <button 
                        onClick={() => setPreviewFileUrl(null)}
                        className="text-[10px] text-red-400 hover:underline font-bold"
                      >
                        Fermer l'aperçu
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 text-center text-slate-500 p-6">
                    <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center mx-auto text-slate-700 border border-slate-800">
                      <ClipboardCheck className="w-6 h-6 text-slate-500" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400">En attente d'ouverture</p>
                      <p className="text-[10px] text-slate-600 mt-1 max-w-50 mx-auto">
                        Cliquez sur "Ouvrir l'aperçu" devant une pièce justificative pour charger l'image numérisée à l'écran.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* CADRAN STATISTIQUE GLOBAL DE FIN DE PROCESSUS */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
              <h4 className="text-[10px] uppercase font-black text-slate-400 tracking-wide mb-2">Progression de l'audit du dossier</h4>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full transition-all duration-300"
                  style={{ width: `${(Object.keys(statutValidation).length / dossierGlobal.totalConseillers) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between items-center text-[11px] font-bold text-slate-500 mt-2">
                <span>{Object.keys(statutValidation).length} traité(s)</span>
                <span>{dossierGlobal.totalConseillers - Object.keys(statutValidation).length} restants</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

