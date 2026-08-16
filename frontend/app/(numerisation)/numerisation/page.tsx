"use client"; // <--- TRÈS IMPORTANT pour Next.js (App Router)

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';

import {
  FileText,
  Upload,
  Scan,
  Save,
  Layers,
  Users,
  XCircle,
  Eye,
  ArrowRight,
  HelpCircle,
  Flag,
  Trash2
} from 'lucide-react';


interface DocumentPiece {
  id: string;
  label: string;
  status: 'empty' | 'uploaded';
  mappedFileUrl?: string;
}

interface ScannedItem {
  id: string;
  orderNumber: number;
  fileUrl: string;
  name: string;
}

interface Conseiller {
  id_conseiller: number;
  nom_conseiller: string;
  pre_conseiller: string;
  num_ordre: string;
  num_electeur: string;
  num_cni: string;
}

export default function NumerisationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const fileInputRef = useRef<HTMLInputElement>(null);


  // Numéro du dossier reçu depuis la page précédente
  const numeroDossier = searchParams.get('numeroDossier') || '';

  // 2. États provenant de la base de données (Simulation automatique)
  const [partiPolitique] = useState('Rassemblement des Démocrates');
  const [intitule] = useState('Liste pour les Élections Senatoriales');
  const [nbConseillers] = useState('05');

  // États de l'interface utilisateur
  const [symboleFile, setSymboleFile] = useState<File | null>(null);
  const [symboleUrl, setSymboleUrl] = useState<string | null>(null);
  const [orderNumber, setOrderNumber] = useState<string>('');
  const [scannedFiles, setScannedFiles] = useState<ScannedItem[]>([]);
  const [conseillers, setConseillers] = useState<Conseiller[]>([]);
  const [selectedConseiller, setSelectedConseiller] =
    useState<Conseiller | null>(null);

  const [loadingConseillers, setLoadingConseillers] = useState(false);
  const [errorConseillers, setErrorConseillers] = useState<string | null>(null);
  const [selectedScannedItem, setSelectedScannedItem] = useState<ScannedItem | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Nomenclature officielle demandée pour les pièces
  const [pieces, setPieces] = useState<DocumentPiece[]>([
    { id: 'extrait_naiss', label: "Extrait d'acte de naissance", status: 'empty' },
    { id: 'casier_jud', label: 'Casier judiciaire', status: 'empty' },
    { id: 'certif_nat', label: 'Certificat de nationalité', status: 'empty' },
    { id: 'recu_caution', label: 'Reçu de cautionnement', status: 'empty' },
    { id: 'decl_perso', label: 'Déclaration personnelle de candidature', status: 'empty' },
    { id: 'attest_regul', label: 'Attestation de régularité fiscale', status: 'empty' },
    { id: 'photo', label: "Photo d'identité", status: 'empty' },
    { id: 'attest_res', label: 'Attestation de résidence', status: 'empty' },
  ]);

  const agentName = "Alhssane F. Bah";

  // 3. Gestionnaires d'événements
  const handleSymboleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSymboleFile(file);
      setSymboleUrl(URL.createObjectURL(file));
    }
  };

  const handleScanSimulation = () => {
    if (!orderNumber.trim()) {
      alert("Erreur : Le champ N° d'ordre est obligatoire avant de lancer la numérisation.");
      return;
    }

    const dummyImageUrl = `https://images.unsplash.com/photo-1568667256549-094345857637?q=80&w=600&auto=format&fit=crop`;

    const newScan: ScannedItem = {
      id: `scan-${Date.now()}`,
      orderNumber: Number(orderNumber),
      fileUrl: dummyImageUrl,
      name: `Document Brut #${Date.now().toString().slice(-4)}`
    };

    setScannedFiles(prev => [...prev, newScan]);
    setSelectedScannedItem(newScan);
  };

  const handlePositionnePiece = (pieceId: string) => {
    if (!selectedScannedItem) {
      alert("Veuillez d'abord sélectionner l'une des pièces numérisées alignées dans la zone ci-dessus.");
      return;
    }

    setPieces(prevPieces => prevPieces.map(piece => {
      if (piece.id === pieceId) {
        return {
          ...piece,
          status: 'uploaded',
          mappedFileUrl: selectedScannedItem.fileUrl
        };
      }
      return piece;
    }));

    setPreviewUrl(null);
    setSelectedScannedItem(null);
  };

  const handleResetPiece = (pieceId: string) => {
    setPieces(prevPieces => prevPieces.map(piece => {
      if (piece.id === pieceId) {
        return {
          ...piece,
          status: 'empty',
          mappedFileUrl: undefined
        };
      }
      return piece;
    }));
    setPreviewUrl(null);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderNumber) {
      alert("Le numéro d'ordre est obligatoire.");
      return;
    }
    alert('Dossier et pièces enregistrés avec succès au système CEI !');
  };

  const handleCancel = () => {
    if (confirm('Voulez-vous vraiment annuler la saisie ?')) {
      setSymboleFile(null);
      setSymboleUrl(null);
      setScannedFiles([]);
      setOrderNumber('');
      setPreviewUrl(null);
      setSelectedScannedItem(null);
      setPieces(prev => prev.map(p => ({ ...p, status: 'empty', mappedFileUrl: undefined })));
    }
  };

  // Gestion de la déconnexion avec blocage du retour arrière
  function handleLogout(event: React.MouseEvent<HTMLButtonElement>): void {
    event.preventDefault();

    if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
      // Nettoyage des sessions ou tokens si présents
      sessionStorage.clear();
      localStorage.removeItem('token'); // Exemple

      // Remplacer l'historique pour bloquer le bouton "Retour" du navigateur
      router.replace("/");
    }
  }

  useEffect(() => {
    const chargerConseillers = async () => {
      if (!numeroDossier.trim()) {
        setConseillers([]);
        return;
      }

      try {
        setLoadingConseillers(true);
        setErrorConseillers(null);

        const response = await fetch(
          `http://localhost:4000/dossiers/numero/${encodeURIComponent(numeroDossier)}`
        );

        if (!response.ok) {
          throw new Error("Dossier introuvable");
        }

        const dossier = await response.json();

        console.log("Dossier récupéré :", dossier);

        setConseillers(dossier.conseillers || []);

      } catch (error) {
        console.error(error);
        setConseillers([]);
        setErrorConseillers(
          "Impossible de récupérer les conseillers de ce dossier."
        );
      } finally {
        setLoadingConseillers(false);
      }
    };

    chargerConseillers();
  }, [numeroDossier]);

  return (
    <div className="min-h-screen w-full bg-slate-100 flex flex-col font-sans">
      <div className="w-full flex-1 bg-white flex flex-col justify-between">

        {/* ================= HEADER ================= */}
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

        {/* Corps de la page */}
        <form onSubmit={handleSave} className="p-6 space-y-6 flex-1 flex flex-col justify-between">
          <div className="space-y-6">

            {/* 1. SECTION DATA DE LA BD */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 shadow-inner grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* Parti Politique */}
              <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-500">
                  <Flag className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Parti Politique</p>
                  <p className="text-xs font-bold text-slate-800 truncate">{partiPolitique}</p>
                </div>
              </div>

              {/* Intitulé du Dossier */}
              <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-500">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-[10px] uppercase font-bold text-slate-400">Intitulé du Dossier</p>
                  <p className="text-xs font-bold text-slate-800 truncate">{intitule}</p>
                </div>
              </div>

              {/* Nombre de Conseillers */}
              <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                <div className="p-2 bg-orange-50 rounded-lg text-orange-500">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Nombre de Conseillers</p>
                  <p className="text-sm font-black text-slate-800">{nbConseillers}</p>
                </div>
              </div>

              {/* N° d'ordre */}
              <div className="bg-amber-50 p-2.5 rounded-lg border border-amber-300 shadow-sm flex flex-col gap-1">
                <label className="text-[10px] uppercase font-black text-amber-800 flex items-center gap-1">
                  N° d'ordre du Conseiller <span className="text-red-500 font-bold">*</span>
                </label>
                <input
                  type="number"
                  required
                  placeholder="Ex: 1"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  className="w-full border border-amber-300 rounded px-3 py-1 bg-white text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            {/* 2. SECTION MODULE DE CAPTURE */}
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Bloc Bouton Symbole */}
                <div className="space-y-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={handleSymboleChange}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-11 bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm px-4 rounded-xl transition flex items-center justify-center gap-2 shadow"
                  >
                    <Upload className="w-4 h-4 text-orange-400" />
                    Récupérer le Symbole
                  </button>

                  {symboleUrl ? (
                    <div className="flex items-center gap-3 p-2 bg-slate-50 border border-slate-200 rounded-lg max-w-xs animate-fadeIn">
                      <div className="w-12 h-12 relative bg-white border border-slate-300 rounded overflow-hidden flex-shrink-0">
                        <img src={symboleUrl} alt="Symbole" className="w-full h-full object-contain" />
                      </div>
                      <span className="text-[11px] font-semibold text-emerald-600 truncate flex-1">✓ Symbole rattaché</span>
                    </div>
                  ) : (
                    <p className="text-[11px] text-slate-400 italic">Aucun symbole sélectionné.</p>
                  )}
                </div>

                {/* Bloc Bouton Numérisation */}
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={handleScanSimulation}
                    className={`w-full h-11 font-black text-sm px-4 rounded-xl transition flex items-center justify-center gap-2 shadow ${orderNumber.trim()
                      ? 'bg-orange-500 hover:bg-orange-600 text-white'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                  >
                    <Scan className="w-4 h-4 animate-pulse" />
                    Numérisation globale des pièces
                  </button>
                  <p className="text-[11px] text-slate-400">
                    Déclenche la capture scanner complète pour le conseiller actuel.
                  </p>
                </div>

              </div>
            </div>

            {/* 3. ALIGNEMENT DES PIÈCES NUMÉRISÉES BRUTES */}
            <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm space-y-2">
              <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                Bac de réception : Pièces brutes numérisées à traiter
              </h4>
              <div className="flex gap-3 overflow-x-auto pb-3 pt-1 min-h-[90px] scrollbar-thin">
                {scannedFiles.length === 0 ? (
                  <div className="text-xs text-slate-400 italic bg-slate-50 w-full p-4 rounded-lg border border-dashed border-slate-200 text-center flex items-center justify-center gap-2">
                    <HelpCircle className="w-4 h-4 text-slate-300" />
                    Le bac est vide. Veuillez renseigner le N° d'ordre et cliquer sur "Numérisation".
                  </div>
                ) : (
                  scannedFiles.map((file) => {
                    const isSelected = selectedScannedItem?.id === file.id;
                    return (
                      <div
                        key={file.id}
                        onClick={() => {
                          setSelectedScannedItem(file);
                          setPreviewUrl(file.fileUrl);
                        }}
                        className={`flex-shrink-0 w-24 border rounded-lg p-1.5 cursor-pointer transition-all relative ${isSelected
                          ? 'border-orange-500 bg-orange-50/40 ring-2 ring-orange-500/20 shadow-md'
                          : 'border-slate-200 bg-slate-50 hover:bg-white'
                          }`}
                      >
                        <div className="h-14 bg-slate-200 rounded overflow-hidden">
                          <img src={file.fileUrl} alt={file.name} className="w-full h-full object-cover" />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* 4. ZONE DE TRAVAIL */}
            <div className="flex flex-row gap-4 items-stretch w-full">
              {/* ================= LISTE DES CONSEILLERS ================= */}
              <div className="w-[280px] flex-shrink-0 border border-slate-200 rounded-xl bg-white shadow-sm flex flex-col overflow-hidden">

                {/* Titre */}
                <div className="bg-slate-800 text-white px-4 py-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      Conseillers
                    </span>

                    <span className="text-[10px] bg-orange-500 px-2 py-1 rounded-full font-bold">
                      {conseillers.length}
                    </span>
                  </div>
                </div>

                {/* Liste */}
                <div className="p-2 space-y-1 max-h-[380px] overflow-y-auto">

                  {loadingConseillers && (
                    <div className="p-4 text-center text-xs text-slate-400">
                      Chargement des conseillers...
                    </div>
                  )}

                  {errorConseillers && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-xs font-semibold text-red-600">
                        {errorConseillers}
                      </p>
                    </div>
                  )}

                  {!loadingConseillers &&
                    !errorConseillers &&
                    conseillers.length === 0 && (
                      <div className="p-4 text-center text-xs text-slate-400 italic">
                        Aucun conseiller trouvé pour ce dossier.
                      </div>
                    )}

                  {conseillers.map((conseiller) => {

                    const isSelected =
                      selectedConseiller?.id_conseiller === conseiller.id_conseiller;

                    return (
                      <button
                        key={conseiller.id_conseiller}
                        type="button"
                        onClick={() => {
                          setSelectedConseiller(conseiller);

                          // Le numéro d'ordre est automatiquement récupéré
                          setOrderNumber(conseiller.num_ordre);

                          // On nettoie les anciennes sélections
                          setSelectedScannedItem(null);
                          setPreviewUrl(null);
                        }}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all text-left ${isSelected
                          ? "border-orange-500 bg-orange-50 shadow-sm"
                          : "border-slate-100 bg-slate-50 hover:bg-white hover:border-slate-300"
                          }`}
                      >

                        {/* Numéro d'ordre */}
                        <div
                          className={`w-9 h-9 flex-shrink-0 rounded-lg flex items-center justify-center font-black text-sm ${isSelected
                            ? "bg-orange-500 text-white"
                            : "bg-slate-200 text-slate-600"
                            }`}
                        >
                          {conseiller.num_ordre}
                        </div>

                        {/* Informations */}
                        <div className="min-w-0 flex-1">

                          <p
                            className={`text-xs font-bold truncate ${isSelected
                              ? "text-orange-700"
                              : "text-slate-700"
                              }`}
                          >
                            {conseiller.nom_conseiller}{" "}
                            {conseiller.pre_conseiller}
                          </p>

                          <p className="text-[9px] text-slate-400 truncate">
                            Électeur : {conseiller.num_electeur}
                          </p>

                        </div>

                        {/* Flèche */}
                        <ArrowRight
                          className={`w-4 h-4 flex-shrink-0 ${isSelected
                            ? "text-orange-500"
                            : "text-slate-300"
                            }`}
                        />

                      </button>
                    );
                  })}
                </div>
              </div>
              {/* ZONE DE POSITIONNEMENT */}
              <div className="flex-1 border border-slate-200 rounded-xl bg-white shadow-sm flex flex-col overflow-hidden">
                <div className="bg-slate-800 text-white px-4 py-3 flex justify-between items-center">
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Nomenclature & Affectation Finale
                  </span>
                  {selectedScannedItem && (
                    <span className="text-[10px] font-bold bg-orange-500 text-white px-2 py-0.5 rounded animate-pulse">
                      Sélection active prête à l'affectation
                    </span>
                  )}
                </div>

                <div className="p-4 space-y-2 max-h-[380px] overflow-y-auto">
                  <p className="text-[11px] text-slate-500 italic mb-2">
                    Instructions : 1. Cliquez sur une image dans le bac ci-dessus ➜ 2. Cliquez sur "Positionner" devant le nom correspondant.
                  </p>
                  {pieces.map((piece) => {
                    return (
                      <div
                        key={piece.id}
                        className={`flex items-center justify-between p-2 border rounded-lg transition-all ${piece.status === 'uploaded'
                          ? 'border-emerald-500 bg-emerald-50/40'
                          : 'border-slate-100 bg-slate-50/50'
                          }`}
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
                          {piece.status === 'uploaded' && piece.mappedFileUrl && (
                            <div className="w-10 h-10 border border-emerald-300 rounded overflow-hidden bg-white flex-shrink-0 animate-fadeIn">
                              <img src={piece.mappedFileUrl} alt={piece.label} className="w-full h-full object-cover" />
                            </div>
                          )}
                          <div className="overflow-hidden">
                            <span className="text-xs font-bold text-slate-700 block truncate">{piece.label}</span>
                            <span className="text-[9px] text-slate-400">
                              {piece.status === 'uploaded' ? '✓ Document correctement positionné' : '⚠️ Emplacement vide'}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handlePositionnePiece(piece.id)}
                            className={`text-[11px] font-bold px-2.5 py-1.5 rounded border transition flex items-center gap-1 ${piece.status === 'uploaded'
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300 hover:bg-emerald-200'
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100 hover:border-slate-400'
                              }`}
                          >
                            <span>{piece.status === 'uploaded' ? 'Réaffecter' : 'Positionner'}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>

                          {piece.mappedFileUrl && (
                            <>
                              <button
                                type="button"
                                onClick={() => setPreviewUrl(piece.mappedFileUrl || null)}
                                className="bg-slate-800 text-white p-1.5 rounded hover:bg-slate-900 transition"
                                title="Inspecter ce document"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>

                              <button
                                type="button"
                                onClick={() => handleResetPiece(piece.id)}
                                className="bg-red-50 text-red-600 border border-red-200 p-1.5 rounded hover:bg-red-100 hover:text-red-700 transition"
                                title="Enlever la pièce (Erreur)"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ÉCRAN DE CONTRÔLE */}
              <div className="w-[240px] flex-shrink-0 border border-slate-200 rounded-xl bg-white shadow-sm flex flex-col overflow-hidden">
                <div className="bg-slate-800 text-white px-3 py-3 border-b border-slate-700">
                  <span className="text-[11px] font-bold uppercase tracking-wider block text-center">
                    Écran de Contrôle
                  </span>
                </div>

                <div className="p-3 flex-1 flex flex-col items-center justify-center bg-slate-950 min-h-[220px] relative">
                  {previewUrl ? (
                    <div className="w-full h-full flex flex-col justify-center items-center space-y-2 animate-fadeIn">
                      <div className="relative w-full h-44 border border-slate-800 rounded bg-black overflow-hidden shadow-inner">
                        <img
                          src={previewUrl}
                          alt="Contrôle d'intégrité"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <p className="text-[9px] text-slate-400 font-mono tracking-wider bg-black/40 py-1 w-full text-center rounded border border-slate-900">
                        Aperçu du rendu
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2 text-center text-slate-500 p-2">
                      <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center mx-auto text-slate-700 border border-slate-800">
                        <FileText className="w-3.5 h-3.5" />
                      </div>
                      <p className="text-[11px] font-medium text-slate-500">Aucun aperçu actif</p>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* Action bas du formulaire */}
          <div className="pt-4 border-t border-slate-200 flex justify-end items-center gap-3 mt-6">
            <button
              type="button"
              onClick={handleCancel}
              className="w-auto border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs px-5 py-2.5 rounded-lg transition flex items-center justify-center gap-2"
            >
              <XCircle className="w-4 h-4 text-slate-400" />
              <span>ANNULER </span>
            </button>

            <button
              type="submit"
              className="w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-6 py-2.5 rounded-lg shadow transition flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>ENREGISTRER</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}