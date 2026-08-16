"use client";

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { 
  Save, 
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
  Upload,
  Scan,
  RefreshCw,
  CheckCircle,
  XCircle,
  Edit3,
  Clock,
  Phone,
  Check,
  X,
  AlertOctagon,
  Palette
} from 'lucide-react';

// --- INTERFACES & TYPES ---
interface PieceModifiable {
  id: string;
  label: string;
  isUploaded: boolean;
  dateEtablissement: string;
  lieuEtablissement: string;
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
  pereNom: string;
  perePrenom: string;
  pereDateNaissance: string;
  pereLieuNaissance: string;
  mereNom: string;
  merePrenom: string;
  mereDateNaissance: string;
  mereLieuNaissance: string;
  pieces: PieceModifiable[];
}

export default function EditionEtVerificationPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 1. INFORMATIONS GLOBALES DU DOSSIER (Avec Couleur, Nombre de conseillers et Infos de Dépôt)
  const [dossierGlobal, setDossierGlobal] = useState({
    numeroDossier: "CEI-SEN-2026-0894",
    region: "Lagunes",
    circonscription: "Abidjan Ville",
    partiPolitique: "Rassemblement des Démocrates",
    sigle: "RDD",
    intitule: "Liste pour les Élections Senatoriales",
    symboleUrl: "https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=150&auto=format&fit=crop",
    couleurChoisie: "#F59E0B", // Orange par exemple
    couleurNom: "Orange National",
    totalConseillers: 65,
    // Informations statiques de dépôt
    deposantNom: "KOUADIO",
    deposantPrenom: "Koffi Emmanuel",
    deposantContact: "+225 07 47 88 99 10",
    dateDepot: "24/06/2026",
    heureDepot: "14:32"
  });

  // 2. SIMULATION DE CHARGEMENT DE DONNÉES PAR DÉFAUT
  const genererInitialData = (num: number): ConseillerData => ({
    orderNumber: num,
    nom: num === 1 ? "KONE" : `Candidat`,
    prenom: num === 1 ? "Issa" : `Prénom ${num}`,
    dateNaissance: "1988-04-12",
    lieuNaissance: "Abidjan",
    adressePostale: "01 BP 2544 Abidjan 01",
    numeroCNI: `CI000${100000 + num}`,
    pereNom: "KONE",
    perePrenom: "Moustapha",
    pereDateNaissance: "1955-02-05",
    pereLieuNaissance: "Bouaké",
    mereNom: "TRAORE",
    merePrenom: "Aminata",
    mereDateNaissance: "1962-09-20",
    mereLieuNaissance: "Korhogo",
    pieces: [
      { id: 'extrait', label: "Extrait d'acte de naissance", isUploaded: true, dateEtablissement: "2026-01-15", lieuEtablissement: "Mairie d'Abobo", fileUrl: "https://images.unsplash.com/photo-1568667256549-094345857637" },
      { id: 'certif_nat', label: "Certificat de nationalité", isUploaded: true, dateEtablissement: "2026-01-22", lieuEtablissement: "Tribunal du Plateau", fileUrl: "https://images.unsplash.com/photo-1568667256549-094345857637" },
      { id: 'casier_jud', label: "Casier judiciaire", isUploaded: true, dateEtablissement: "2026-02-10", lieuEtablissement: "Casier Judiciaire Central", fileUrl: "https://images.unsplash.com/photo-1568667256549-094345857637" },
      { id: 'fiscal', label: "Attestation de régularité fiscale", isUploaded: true, dateEtablissement: "2026-02-02", lieuEtablissement: "DGE Plateau", fileUrl: "https://images.unsplash.com/photo-1568667256549-094345857637" },
      { id: 'residence', label: "Certificat de résidence", isUploaded: true, dateEtablissement: "2026-01-18", lieuEtablissement: "Commissariat 22ème Arr.", fileUrl: "https://images.unsplash.com/photo-1568667256549-094345857637" },
      { id: 'candidature', label: "Déclaration de candidature", isUploaded: true, dateEtablissement: "2026-02-25", lieuEtablissement: "Siège RDD", fileUrl: "https://images.unsplash.com/photo-1568667256549-094345857637" },
      { id: 'investiture', label: "Lettre d'investiture des 65 conseillers", isUploaded: true, dateEtablissement: "2026-02-20", lieuEtablissement: "Secrétariat Général", fileUrl: "https://images.unsplash.com/photo-1568667256549-094345857637" },
    ]
  });

  // 3. ÉTATS DE NAVIGATION, FORMULAIRE ET DÉCISION FINALE
  const [currentOrder, setCurrentOrder] = useState<number>(1);
  const [searchOrderInput, setSearchOrderInput] = useState<string>("");
  const [previewFileUrl, setPreviewFileUrl] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string>("");
  const [formData, setFormData] = useState<ConseillerData>(genererInitialData(1));
  const [activePieceIdForUpload, setActivePieceIdForUpload] = useState<string | null>(null);

  // États pour la décision finale sur le dossier complet
  const [decisionFinale, setDecisionFinale] = useState<'VALIDE' | 'REJETE' | null>(null);
  const [motifRejet, setMotifRejet] = useState<string>("");

  const agentName = "Alhssane F. Bah";

  const chargerConseiller = (numOrder: number) => {
    setCurrentOrder(numOrder);
    setFormData(genererInitialData(numOrder));
    setPreviewFileUrl(null);
  };

  const handleNext = () => {
    if (currentOrder < dossierGlobal.totalConseillers) {
      chargerConseiller(currentOrder + 1);
    }
  };

  const handlePrev = () => {
    if (currentOrder > 1) {
      chargerConseiller(currentOrder - 1);
    }
  };

  const handleSearchOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(searchOrderInput, 10);
    if (num >= 1 && num <= dossierGlobal.totalConseillers) {
      chargerConseiller(num);
      setSearchOrderInput("");
    } else {
      alert(`Veuillez entrer un numéro valide entre 1 et ${dossierGlobal.totalConseillers}`);
    }
  };

  const handleInputChange = (field: keyof ConseillerData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePieceMetadataChange = (pieceId: string, key: 'dateEtablissement' | 'lieuEtablissement', value: string) => {
    setFormData(prev => ({
      ...prev,
      pieces: prev.pieces.map(p => p.id === pieceId ? { ...p, [key]: value } : p)
    }));
  };

  const triggerFileReplacement = (pieceId: string) => {
    setActivePieceIdForUpload(pieceId);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && activePieceIdForUpload) {
      const file = e.target.files[0];
      const localUrl = URL.createObjectURL(file);

      setFormData(prev => ({
        ...prev,
        pieces: prev.pieces.map(p => p.id === activePieceIdForUpload ? { ...p, isUploaded: true, fileUrl: localUrl } : p)
      }));

      const pieceMiseAJour = formData.pieces.find(p => p.id === activePieceIdForUpload);
      if (pieceMiseAJour) {
        setPreviewFileUrl(localUrl);
        setPreviewTitle(pieceMiseAJour.label);
      }
      setActivePieceIdForUpload(null);
    }
  };

  const handleGlobalScanCorrection = () => {
    const dummyScanUrl = `https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop`;
    alert("Scanner connecté : Re-numérisation en bloc effectuée.");
    setFormData(prev => ({
      ...prev,
      pieces: prev.pieces.map(p => ({ ...p, isUploaded: true, fileUrl: dummyScanUrl }))
    }));
  };

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Mise à jour enregistrée pour le conseiller N° ${formData.orderNumber} !`);
    handleNext();
  };

  // Traitement de la décision finale
  const enregistrerDecisionDossier = () => {
    if (!decisionFinale) {
      alert("Veuillez d'abord sélectionner une décision (Valider ou Rejeter le dossier).");
      return;
    }
    if (decisionFinale === 'REJETE' && !motifRejet.trim()) {
      alert("Erreur : Veuillez spécifier un motif pour le rejet du dossier.");
      return;
    }

    alert(`Décision finale transmise avec succès !\nStatut : ${decisionFinale}\n${decisionFinale === 'REJETE' ? `Motif : ${motifRejet}` : ''}`);
  };

  function handleLogout(event: React.MouseEvent<HTMLButtonElement>): void {
    throw new Error('Function not implemented.');
  }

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

      <input type="file" ref={fileInputRef} className="hidden" accept="image/*,application/pdf" onChange={handleFileChange} />

      <div className="w-full max-w-7xl space-y-6">

        {/* ================= BLOC 1 : CADRE DE VÉRIFICATION DU DOSSIER + INFORMATIONS DE DÉPÔT ================= */}
        <section className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
          <div className=" bg-[#E27D24] text-white px-6 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Building className="w-5 h-5 text-amber-400" />
              <h2 className="text-xs font-bold uppercase tracking-wider">
                Examen du Dossier : <span className="text-amber-400 font-mono text-sm">{dossierGlobal.numeroDossier}</span>
              </h2>
            </div>
            <span className="text-[11px] bg-amber-500/20 text-amber-400 font-bold px-3 py-1 rounded-full border border-amber-500/30 flex items-center gap-1">
              <Edit3 className="w-3 h-3" /> Saisie corrective & Décision
            </span>
          </div>
          
          <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50/50">
            
            {/* Colonne gauche : Métadonnées et vérifications visuelles (Couleur, Conseillers) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div>
                <label className="text-[9px] uppercase font-bold text-slate-400">Région</label>
                <input type="text" value={dossierGlobal.region} onChange={(e) => setDossierGlobal({...dossierGlobal, region: e.target.value})} className="w-full border rounded p-1.5 text-xs font-bold text-slate-800 bg-white" />
              </div>
              <div>
                <label className="text-[9px] uppercase font-bold text-slate-400">Circonscription</label>
                <input type="text" value={dossierGlobal.circonscription} onChange={(e) => setDossierGlobal({...dossierGlobal, circonscription: e.target.value})} className="w-full border rounded p-1.5 text-xs font-bold text-slate-800 bg-white" />
              </div>
              <div>
                <label className="text-[9px] uppercase font-bold text-slate-400">Parti & Sigle</label>
                <input type="text" value={`${dossierGlobal.partiPolitique} (${dossierGlobal.sigle})`} disabled className="w-full border rounded p-1.5 text-xs font-bold text-slate-700 bg-slate-100/80" />
              </div>
              <div className="col-span-1 sm:col-span-2">
                <label className="text-[9px] uppercase font-bold text-slate-400">Intitulé de la Liste</label>
                <input type="text" value={dossierGlobal.intitule} onChange={(e) => setDossierGlobal({...dossierGlobal, intitule: e.target.value})} className="w-full border rounded p-1.5 text-xs font-bold text-slate-800 bg-white" />
              </div>
              
              {/* VÉRIFICATION : Nombre de conseillers et Couleur choisie */}
              <div className="bg-white border rounded p-2 flex items-center gap-2 shadow-sm">
                <Users className="w-4 h-4 text-blue-600" />
                <div>
                  <p className="text-[9px] uppercase font-bold text-slate-400">Nbre Conseillers</p>
                  <p className="text-xs font-black text-slate-800">{dossierGlobal.totalConseillers} inscrits</p>
                </div>
              </div>
              <div className="bg-white border rounded p-2 flex items-center gap-2 shadow-sm">
                <div className="w-5 h-5 rounded-full border border-slate-300" style={{ backgroundColor: dossierGlobal.couleurChoisie }} />
                <div>
                  <p className="text-[9px] uppercase font-bold text-slate-400">Couleur de Liste</p>
                  <p className="text-xs font-black text-slate-800">{dossierGlobal.couleurNom}</p>
                </div>
              </div>
              <div className="flex items-center justify-center bg-white p-1 border rounded shadow-sm">
                <div className="relative w-10 h-10">
                  <img src={dossierGlobal.symboleUrl} alt="Logo" className="w-full h-full object-contain" />
                </div>
              </div>
            </div>

            {/* Colonne droite : FICHE DE DÉPÔT STATIQUE DU DOSSIER */}
            <div className="lg:col-span-5 bg-blue-900 text-blue-50 p-4 rounded-xl shadow-inner space-y-3">
              <div className="flex items-center gap-1.5 border-b border-blue-800 pb-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span className="text-[11px] font-black uppercase tracking-wider">Fiche de Dépôt Physique</span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <p className="text-[9px] text-blue-300 uppercase font-medium">Nom du Déposant</p>
                  <p className="font-bold text-white">{dossierGlobal.deposantNom}</p>
                </div>
                <div>
                  <p className="text-[9px] text-blue-300 uppercase font-medium">Prénom du Déposant</p>
                  <p className="font-bold text-white">{dossierGlobal.deposantPrenom}</p>
                </div>
                <div>
                  <p className="text-[9px] text-blue-300 uppercase font-medium">Contact Tél.</p>
                  <p className="font-mono font-bold text-white flex items-center gap-1"><Phone className="w-3 h-3"/> {dossierGlobal.deposantContact}</p>
                </div>
                <div>
                  <p className="text-[9px] text-blue-300 uppercase font-medium">Horodatage de Dépôt</p>
                  <p className="font-bold text-amber-400 flex items-center gap-1"><Calendar className="w-3 h-3"/> {dossierGlobal.dateDepot} à {dossierGlobal.heureDepot}</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ================= BARRE DE NAVIGATION PAS-A-PAS (65 CONSEILLERS) ================= */}
        <section className="bg-white rounded-xl shadow-md border border-slate-200 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className=" bg-green-700 text-white rounded-xl p-3 flex items-center gap-3 shadow-md shadow-amber-100">
              <Users className="w-6 h-6" />
              <div className=''>
                <p className="text-[10px] uppercase font-bold text-amber-100 leading-none">Conseiller en traitement</p>
                <p className="text-xl font-black">{String(currentOrder).padStart(2, '0')} <span className="text-xs font-normal text-amber-100">/ {dossierGlobal.totalConseillers}</span></p>
              </div>
            </div>

            <div className="flex gap-1.5">
              <button type="button" onClick={handlePrev} disabled={currentOrder === 1} className="p-2 border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 rounded-lg transition">
                <ArrowLeft className="w-5 h-5 text-slate-700" />
              </button>
              <button type="button" onClick={handleNext} disabled={currentOrder === dossierGlobal.totalConseillers} className="p-2 border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 rounded-lg transition">
                <ArrowRight className="w-5 h-5 text-slate-700" />
              </button>
            </div>

            <button
              type="button" onClick={handleGlobalScanCorrection}
              className=" bg-green-700 text-white font-bold text-xs px-3 py-2 rounded-lg flex items-center gap-1.5 shadow transition"
            >
              <Scan className="w-3.5 h-3.5 text-amber-400" />
              Numériser Tout le Dossier Conseiller
            </button>
          </div>

          <form onSubmit={handleSearchOrder} className="flex items-center gap-2">
            <label className="text-xs font-bold text-[#E27D24] whitespace-nowrap">Sauter au N° d'ordre :</label>
            <div className="relative">
              <input 
                type="number" min="1" max="65" placeholder="Ex: 12"
                value={searchOrderInput} onChange={(e) => setSearchOrderInput(e.target.value)}
                className="w-24 border border-green-700 rounded-lg pl-3 pr-8 py-1.5 text-xs font-bold text-[#E27D24] focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button type="submit" className="absolute right-2 top-2.5 text-slate-400">
                <Search className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </section>

        {/* ================= FORMULAIRE PRINCIPAL DE MODIFICATION ET APERÇU ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Saisie & Corrections (8/12) */}
          <form onSubmit={handleSaveChanges} className="lg:col-span-8 space-y-6">
            
            {/* ETAT CIVIL DU CANDIDAT */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
              <div className=" bg-slate-800 text-white px-5 py-2.5 flex items-center gap-2">
                <User className="w-4 h-4 text-amber-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider">État Civil du Conseiller</h3>
              </div>
              
              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Nom de famille</label>
                  <input type="text" required value={formData.nom} onChange={(e) => handleInputChange('nom', e.target.value.toUpperCase())} className="w-full border border-slate-300 rounded p-2 text-xs font-black text-slate-800 focus:ring-1 focus:ring-amber-500 focus:outline-none" />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Tous les prénoms</label>
                  <input type="text" required value={formData.prenom} onChange={(e) => handleInputChange('prenom', e.target.value)} className="w-full border border-slate-300 rounded p-2 text-xs font-bold text-slate-800 focus:ring-1 focus:ring-amber-500 focus:outline-none" />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">N° d'ordre du Conseiller</label>
                  <input type="number" disabled value={formData.orderNumber} className="w-full border border-slate-200 bg-slate-50 text-amber-700 rounded p-2 text-xs font-mono font-black" />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Date de Naissance</label>
                  <input type="date" required value={formData.dateNaissance} onChange={(e) => handleInputChange('dateNaissance', e.target.value)} className="w-full border border-slate-300 rounded p-2 text-xs font-medium text-slate-800 focus:ring-1 focus:ring-amber-500 focus:outline-none" />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Lieu de Naissance</label>
                  <input type="text" required value={formData.lieuNaissance} onChange={(e) => handleInputChange('lieuNaissance', e.target.value)} className="w-full border border-slate-300 rounded p-2 text-xs font-bold text-slate-800 focus:ring-1 focus:ring-amber-500 focus:outline-none" />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">N° de CNI</label>
                  <input type="text" required value={formData.numeroCNI} onChange={(e) => handleInputChange('numeroCNI', e.target.value)} className="w-full border border-slate-300 rounded p-2 text-xs font-mono font-bold text-slate-800 focus:ring-1 focus:ring-amber-500 focus:outline-none" />
                </div>
                <div className="sm:col-span-2 md:col-span-3">
                  <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Adresse Postale Complète</label>
                  <input type="text" required value={formData.adressePostale} onChange={(e) => handleInputChange('adressePostale', e.target.value)} className="w-full border border-slate-300 rounded p-2 text-xs font-medium text-slate-800 focus:ring-1 focus:ring-amber-500 focus:outline-none" />
                </div>
              </div>
            </div>

            {/* FILIATION PARENTALE */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
              <div className="bg-[#E27D24] text-white px-5 py-2.5 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-slate-300" />
                <h3 className="text-xs font-bold uppercase tracking-wider">Filiation Parentale (Nom, Prénom, Date et Lieu)</h3>
              </div>
              
              <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Père */}
                <div className="border border-slate-100 bg-slate-50/50 p-4 rounded-xl space-y-3">
                  <span className="text-[11px] font-black text-slate-500 uppercase tracking-wide block border-b pb-1">Généalogie du Père</span>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] uppercase font-bold text-slate-400">Nom du Père</label>
                      <input type="text" value={formData.pereNom} onChange={(e) => handleInputChange('pereNom', e.target.value.toUpperCase())} className="w-full border rounded p-1.5 text-xs font-bold" />
                    </div>
                    <div>
                      <label className="text-[9px] uppercase font-bold text-slate-400">Prénom du Père</label>
                      <input type="text" value={formData.perePrenom} onChange={(e) => handleInputChange('perePrenom', e.target.value)} className="w-full border rounded p-1.5 text-xs font-bold" />
                    </div>
                    <div>
                      <label className="text-[9px] uppercase font-bold text-slate-400">Né le</label>
                      <input type="date" value={formData.pereDateNaissance} onChange={(e) => handleInputChange('pereDateNaissance', e.target.value)} className="w-full border rounded p-1.5 text-xs font-medium" />
                    </div>
                    <div>
                      <label className="text-[9px] uppercase font-bold text-slate-400">À (Lieu)</label>
                      <input type="text" value={formData.pereLieuNaissance} onChange={(e) => handleInputChange('pereLieuNaissance', e.target.value)} className="w-full border rounded p-1.5 text-xs font-bold" />
                    </div>
                  </div>
                </div>

                {/* Mère */}
                <div className="border border-slate-100 bg-slate-50/50 p-4 rounded-xl space-y-3">
                  <span className="text-[11px] font-black text-slate-500 uppercase tracking-wide block border-b pb-1">Généalogie de la Mère</span>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] uppercase font-bold text-slate-400">Nom de la Mère</label>
                      <input type="text" value={formData.mereNom} onChange={(e) => handleInputChange('mereNom', e.target.value.toUpperCase())} className="w-full border rounded p-1.5 text-xs font-bold" />
                    </div>
                    <div>
                      <label className="text-[9px] uppercase font-bold text-slate-400">Prénom de la Mère</label>
                      <input type="text" value={formData.merePrenom} onChange={(e) => handleInputChange('merePrenom', e.target.value)} className="w-full border rounded p-1.5 text-xs font-bold" />
                    </div>
                    <div>
                      <label className="text-[9px] uppercase font-bold text-slate-400">Née le</label>
                      <input type="date" value={formData.mereDateNaissance} onChange={(e) => handleInputChange('mereDateNaissance', e.target.value)} className="w-full border rounded p-1.5 text-xs font-medium" />
                    </div>
                    <div>
                      <label className="text-[9px] uppercase font-bold text-slate-400">À (Lieu)</label>
                      <input type="text" value={formData.mereLieuNaissance} onChange={(e) => handleInputChange('mereLieuNaissance', e.target.value)} className="w-full border rounded p-1.5 text-xs font-bold" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PIÈCES NUMÉRISÉES AVEC DATE & LIEU D'ÉTABLISSEMENT */}
            <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
              <div className="bg-[#E27D24] text-white px-5 py-3">
                <h3 className="text-xs font-bold uppercase tracking-wider">Pièces Justificatives obligatoires (Date, Lieu & Numérisation)</h3>
              </div>

              <div className="p-4 space-y-4 divide-y divide-slate-100">
                {formData.pieces.map((piece) => (
                  <div key={piece.id} className="pt-3 first:pt-0 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="w-full md:w-1/3">
                      <div className="flex items-center gap-2">
                        {piece.isUploaded ? <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" /> : <XCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />}
                        <span className="text-xs font-black text-slate-700 tracking-tight block">{piece.label}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 flex-1 w-full">
                      <div>
                        <label className="text-[8px] uppercase font-bold text-slate-400 block mb-0.5">Date d'établissement</label>
                        <input type="date" value={piece.dateEtablissement} onChange={(e) => handlePieceMetadataChange(piece.id, 'dateEtablissement', e.target.value)} className="w-full border border-slate-200 rounded px-2 py-1 text-[11px] font-medium bg-slate-50 focus:bg-white" />
                      </div>
                      <div>
                        <label className="text-[8px] uppercase font-bold text-slate-400 block mb-0.5">Lieu d'établissement</label>
                        <input type="text" value={piece.lieuEtablissement} onChange={(e) => handlePieceMetadataChange(piece.id, 'lieuEtablissement', e.target.value)} className="w-full border border-slate-200 rounded px-2 py-1 text-[11px] font-bold bg-slate-50 focus:bg-white" />
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 w-full md:w-auto justify-end">
                      <button
                        type="button" onClick={() => triggerFileReplacement(piece.id)}
                        className="text-[10px] font-bold bg-amber-50 border border-amber-200 text-amber-800 px-2.5 py-1.5 rounded hover:bg-amber-100 transition flex items-center gap-1"
                      >
                        <RefreshCw className="w-3 h-3" /> <span>Numériser</span>
                      </button>

                      {piece.isUploaded && piece.fileUrl && (
                        <button
                          type="button" onClick={() => { setPreviewFileUrl(piece.fileUrl || null); setPreviewTitle(piece.label); }}
                          className="bg-slate-800 text-white p-1.5 rounded hover:bg-slate-900 transition"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end items-center pt-2">
              <button type="submit" className="w-full sm:w-auto bg-[#E27D24] hover:bg-green-700 text-white font-black text-xs px-6 py-2.5 rounded-xl transition flex items-center justify-center gap-2">
                <Save className="w-4 h-4 text-amber-400" /> ENREGISTRER CE CONSEILLER & ENCHAÎNER
              </button>
            </div>

          </form>

          {/* VISIONNEUSE DE CONTRÔLE DYNAMIQUE (4/12) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="border border-slate-200 rounded-xl bg-white shadow-md overflow-hidden flex flex-col">
              <div className="bg-slate-900 text-white px-4 py-3 border-b border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider block text-center truncate">
                  {previewFileUrl ? `Vérification : ${previewTitle}` : "Moniteur Vidéo Scanner"}
                </span>
              </div>

              <div className="p-4 flex flex-col items-center justify-center bg-slate-950 min-h-[440px] relative">
                {previewFileUrl ? (
                  <div className="w-full h-full flex flex-col justify-center items-center space-y-3">
                    <div className="relative w-full h-[370px] border border-slate-800 rounded bg-black overflow-hidden">
                      <img src={previewFileUrl} alt="Document" className="w-full h-full object-contain" />
                    </div>
                    <div className="flex justify-between items-center w-full bg-slate-900 p-1.5 text-slate-400 text-[10px]">
                      <span>Flux actif chargé</span>
                      <button type="button" onClick={() => setPreviewFileUrl(null)} className="text-red-400 font-bold hover:underline">Fermer</button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 text-center text-slate-500 p-6">
                    <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center mx-auto border border-slate-800 text-amber-500">
                      <Upload className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] text-slate-600 max-w-[180px] mx-auto">
                      Cliquez sur l'icône d'œil d'un document ou sur "Numériser" pour afficher instantanément la pièce modifiée ici.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* =========================================================================
            ================= NOUVEAU MODULE DE DÉCISION FINALE DU DOSSIER =================
            ========================================================================= */}
        <section className="bg-white rounded-xl shadow-lg border-2 border-slate-300 overflow-hidden p-6 mt-8 space-y-4">
          <div className="border-b border-slate-200 pb-2 flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-red-600" />
            <h3 className="text-sm font-black uppercase text-slate-800 tracking-tight">
              Arbitrage et Verdict Final de la Commission (Dossier Entier)
            </h3>
          </div>

          <p className="text-xs text-slate-500 leading-normal">
            Une fois l'examen des 65 conseillers achevé, veuillez prononcer la décision définitive concernant la conformité de ce dossier de candidature pour validation au système central de la CEI.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 items-start">
            
            {/* Colonne 1 : Choix du Verdict */}
            <div className="space-y-3">
              <label className="text-[10px] uppercase font-bold text-slate-400 block">1. Prononcer la Décision</label>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => { setDecisionFinale('VALIDE'); setMotifRejet(""); }}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center gap-3 border transition shadow-sm ${
                    decisionFinale === 'VALIDE'
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-emerald-100'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${decisionFinale === 'VALIDE' ? 'border-white' : 'border-slate-300 bg-slate-50'}`}>
                    {decisionFinale === 'VALIDE' && <Check className="w-3 h-3" />}
                  </div>
                  VALIDER LE DOSSIER COMPLET
                </button>

                <button
                  type="button"
                  onClick={() => setDecisionFinale('REJETE')}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center gap-3 border transition shadow-sm ${
                    decisionFinale === 'REJETE'
                      ? 'bg-rose-600 text-white border-rose-600 shadow-rose-100'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${decisionFinale === 'REJETE' ? 'border-white' : 'border-slate-300 bg-slate-50'}`}>
                    {decisionFinale === 'REJETE' && <X className="w-3 h-3" />}
                  </div>
                  REJETER LE DOSSIER DE LISTE
                </button>
              </div>
            </div>

            {/* Colonne 2 & 3 : Spécification du motif de Rejet */}
            <div className="md:col-span-2 space-y-3">
              <label className="text-[10px] uppercase font-bold text-slate-400 block">
                2. Motif du Rejet <span className={decisionFinale === 'REJETE' ? 'text-rose-500 font-bold' : 'hidden'}>* (Obligatoire en cas de rejet)</span>
              </label>
              
              <textarea
                disabled={decisionFinale !== 'REJETE'}
                placeholder="Ex : Nombre insuffisant de pièces d'investiture / Incohérence majeure sur la filiation parentale du conseiller N° 14 ou non-conformité de la couleur de la liste..."
                value={motifRejet}
                onChange={(e) => setMotifRejet(e.target.value)}
                rows={3}
                className={`w-full p-3 text-xs font-medium rounded-xl border focus:outline-none transition ${
                  decisionFinale === 'REJETE'
                    ? 'bg-white border-rose-300 focus:ring-1 focus:ring-rose-500 text-slate-800'
                    : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              />
            </div>

          </div>

          {/* Bouton de soumission définitive de l'arbitrage */}
          <div className="pt-4 border-t border-slate-200 flex justify-end">
            <button
              type="button"
              onClick={enregistrerDecisionDossier}
              className={`w-full sm:w-auto font-black text-xs px-8 py-3 rounded-xl transition shadow flex items-center justify-center gap-2 ${
                decisionFinale
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              TRANSMETTRE LA DÉCISION FINALE À LA CEI
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}