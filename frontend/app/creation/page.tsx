"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  FileText,
  Save,
  X,
  ArrowLeft,
  Printer,
  CheckCircle,
  Loader2,
  RefreshCcw
} from "lucide-react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

// Interfaces typées selon le schéma Prisma
interface Region {
  id_region: number;
  lib_reg: string;
}

interface Circonscription {
  id_circon: number;
  lib_circon: string;
  id_region: number;
  nombreConseillers?: number;
    quotaMax: number;
}

interface PartiPolitique {
  id_parti: number;
  libParti: string;
}

export default function Create() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    numeroDossier: "",
    region: "", 
    id_parti: "",
    intitule: "",
    circonscription: "",
    deposant: "",
    nombreConseillers: "",
    telephone: "",
    dateEnregistrement: "",
    heureEnregistrement: "",
  });

  const [regionsList, setRegionsList] = useState<Region[]>([]);
  const [circonscriptionsList, setCirconscriptionsList] = useState<Circonscription[]>([]);
  const [partisList, setPartisList] = useState<PartiPolitique[]>([]);
  const [dossiersList, setDossiersList] = useState<any[]>([]); // Typage à améliorer selon le schéma Prisma

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingLists, setIsFetchingLists] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsFetchingLists(true);
      try {
        const [resRegions, resCircon, resPartis,   resDossiers] = await Promise.all([
          fetch(`${API_BASE_URL}/regions`),
          fetch(`${API_BASE_URL}/circonscriptions`),
          fetch(`${API_BASE_URL}/parti-politique`).catch(() => null),
          fetch(`${API_BASE_URL}/dossiers`)
        ]);

        if (resRegions && resRegions.ok) {
          const dataRegions = await resRegions.json();
          setRegionsList(dataRegions);
        }
        if (resCircon && resCircon.ok) {
          const dataCircon = await resCircon.json();
          setCirconscriptionsList(dataCircon);
        }
        if (resPartis && resPartis.ok) {
          const dataPartis = await resPartis.json();
          setPartisList(dataPartis);
        }
      } catch (err) {
        console.error("Erreur lors de la récupération des options du backend :", err);
      } finally {
        setIsFetchingLists(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name === "region") {
      setFormData((prev) => ({
        ...prev,
        region: value,
        circonscription: "",
        nombreConseillers: "", // Réinitialiser aussi
      }));
    } else if (name === "circonscription") {
      // Trouver la circonscription sélectionnée pour récupérer son nombre de conseillers par défaut
      const selectedCirc = circonscriptionsList.find(
        (c) => c.id_circon === Number(value)
      );
      
      setFormData((prev) => ({
        ...prev,
        circonscription: value,
       nombreConseillers: selectedCirc?.quotaMax
  ? String(selectedCirc.quotaMax)
  : "",
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    if (name === "numeroDossier" && value.trim() !== "") {
      setError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.numeroDossier.trim()) {
      setError("Entrer le numéro du dossier");
      return;
    }

    setError("");
    setIsLoading(true);

    const formattedDateDepot = formData.dateEnregistrement 
      ? new Date(formData.dateEnregistrement).toISOString()
      : new Date().toISOString();

    // Alignement parfait avec les champs Prisma du modèle Dossier
    const payload = {
      num_dossier: formData.numeroDossier,
      intituleDoss: formData.intitule,
      nomDuDeposant: formData.deposant,
      contactDeposant: formData.telephone, // Correspond à contactDeposant dans Prisma
      dateDepot: formattedDateDepot,
      heureDepot: formData.heureEnregistrement,
        nombreConseillersDeclare: Number(formData.nombreConseillers),
      statut: "EN_ATTENTE",
      sigle: "", // Requis par Prisma (String)
      id_region: Number(formData.region),
      id_circon: Number(formData.circonscription),
      id_parti: Number(formData.id_parti), // Clé étrangère vers PartiPolitique
      idUtil: 1, // À remplacer dynamiquement avec le token JWT du backend
      id_box: 1,
      id_commission: 1
    };
    console.log(payload);

    try {
      const response = await fetch(`${API_BASE_URL}/dossiers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errData = await response.json();
        const errorMessage = Array.isArray(errData.message) 
          ? errData.message.join(", ") 
          : errData.message || "Erreur lors de la création du dossier.";
        throw new Error(errorMessage);
      }

      await response.json();
      setIsLoading(false);
      setShowModal(true);
    } catch (err: any) {
      setIsLoading(false);
      setError(err.message || "Une erreur est survenue lors de l'enregistrement.");
    }
  };

  const handleReset = () => {
    setFormData({
      numeroDossier: "",
      region: "",
      id_parti: "",
      intitule: "",
      circonscription: "",
      deposant: "",
      nombreConseillers: "",
      telephone: "",
      dateEnregistrement: "",
      heureEnregistrement: "",
    });
    setError("");
    setShowModal(false);
  };

  const agentName = "KONE ROKIA"; 

  const handleLogout = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    router.push("/"); 
  };

  const agentInitials = agentName
    ? agentName.split(' ').filter(Boolean).map(n => n[0]).join('').toUpperCase()
    : "??";

  const filteredCirconscriptions = formData.region
    ? circonscriptionsList.filter(c => c.id_region === Number(formData.region))
    : circonscriptionsList;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* HEADER FIXE */}
      <header className="no-print bg-white border-b border-gray-200 shadow-sm px-6 py-4 flex items-center justify-between z-10">
        <div className="flex items-center space-x-4">
          <Image
            src="/logo cei.png"
            alt="Logo CEI"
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
            <span className="h-2 w-2 rounded-full bg-[#E27D24] animate-pulse"></span>
            Création de Dossier • Élections Municipales
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-bold text-gray-800">{agentName}</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-[#E27D24] text-white flex items-center justify-center font-bold shadow-md">
              {agentInitials}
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

      {/* FORMULAIRE */}
      <form
        onSubmit={handleSubmit}
        className="flex-1 w-full pt-8 px-4 md:px-6 pb-12 max-w-4xl mx-auto space-y-8"
      >
        <div className="flex items-center justify-between gap-3 mb-6 border-b border-gray-200 pb-4">
          <div className="flex items-center gap-3">
            <FileText className="text-blue-600 w-6 h-6" />
            <h2 className="text-lg md:text-xl font-bold uppercase text-gray-800 tracking-wide">
              Informations du dossier
            </h2>
          </div>
          
          <Link
            href="/boxReception"
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-300 bg-white text-gray-700 font-bold text-sm shadow-sm hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <ArrowLeft size={16} />
            Retour
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {/* NUMERO DOSSIER */}
          <div>
            <label className="block mb-2 text-base md:text-lg font-bold text-gray-700">
              N° Dossier <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="numeroDossier"
              value={formData.numeroDossier}
              onChange={handleChange}
              placeholder="0001"
              required
              disabled={isLoading}
              className={`w-full border rounded-xl px-4 py-3 font-normal text-gray-800 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:bg-orange-50/30 focus:border-orange-400 transition-all ${
                error ? "border-red-500 focus:ring-red-500 focus:bg-red-50/20" : "border-gray-300 focus:ring-orange-500/50"
              }`}
            />
            {error && (
              <p className="text-red-500 text-xs md:text-sm mt-1 font-medium flex items-center gap-1">
                ⚠️ {error}
              </p>
            )}
          </div>

          {/* REGION */}
          <div>
            <label className="block mb-2 text-base md:text-lg font-bold text-gray-700">
              Région <span className="text-red-500">*</span>
            </label>
            <select 
              name="region"
              value={formData.region}
              onChange={handleChange}
              required
              disabled={isLoading || isFetchingLists}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 font-normal text-gray-800 uppercase bg-white focus:outline-none focus:ring-2 focus:ring-orange-50/30 focus:border-orange-400 focus:bg-orange-50/30 transition-all disabled:bg-gray-100"
            >
              <option value="" className="normal-case">
                {isFetchingLists ? "Chargement des régions..." : "Sélectionner la région"}
              </option>
              {regionsList.map((reg) => (
                <option key={reg.id_region} value={reg.id_region}>
                  {reg.lib_reg}
                </option>
              ))}
            </select>
          </div>

          {/* CIRCONSCRIPTION */}
          <div>
            <label className="block mb-2 text-base md:text-lg font-bold text-gray-700">
              Circonscription <span className="text-red-500">*</span>
            </label>
            <select 
              name="circonscription"
              value={formData.circonscription}
              onChange={handleChange}
              required
              disabled={isLoading || isFetchingLists || !formData.region}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 font-normal text-gray-800 uppercase bg-white focus:outline-none focus:ring-2 focus:ring-orange-50/30 focus:border-orange-400 focus:bg-orange-50/30 transition-all disabled:bg-gray-100"
            >
              <option value="" className="normal-case">
                {isFetchingLists 
                  ? "Chargement..." 
                  : !formData.region 
                    ? "Veuillez d'abord choisir une région" 
                    : "Sélectionner la circonscription"}
              </option>
              {filteredCirconscriptions.map((circ) => (
                <option key={circ.id_circon} value={circ.id_circon}>
                  {circ.lib_circon}
                </option>
              ))}
            </select>
          </div>

          {/* PARTI POLITIQUE */}
          <div>
            <label className="block mb-2 text-base md:text-lg font-bold text-gray-700">
              Parti Politique <span className="text-red-500">*</span>
            </label>
            <select
              name="id_parti"
              value={formData.id_parti}
              onChange={handleChange}
              required
              disabled={isLoading || isFetchingLists}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 font-normal text-gray-800 uppercase bg-white focus:outline-none focus:ring-2 focus:ring-orange-50/30 focus:border-orange-400 focus:bg-orange-50/30 transition-all disabled:bg-gray-100"
            >
              <option  disabled value="" className="normal-case">
                {isFetchingLists ? "Chargement des partis..." : "Sélectionner le parti"}
              </option>
              {partisList.map((parti) => (
                <option key={parti.id_parti} value={parti.id_parti}>
                  {parti.libParti}
                </option>
              ))}
            </select>
          </div>

          {/* INTITULE */}
          <div>
            <label className="block mb-2 text-base md:text-lg font-bold text-gray-700">
              Intitulé <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="intitule"
              value={formData.intitule}
              onChange={handleChange}
              placeholder="Intitulé de la liste"
              required
              disabled={isLoading}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 font-normal text-gray-800 uppercase bg-white focus:outline-none focus:ring-2 focus:ring-orange-50/30 focus:border-orange-400 focus:bg-orange-50/30 transition-all"
            />
          </div>

          {/* CONSEILLERS */}
          <div>
            <label className="block mb-2 text-base md:text-lg font-bold text-gray-700">
              Nombre de conseillers <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="nombreConseillers"
              value={formData.nombreConseillers}
              onChange={handleChange}
              placeholder="65"
              required
              disabled={isLoading}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 font-normal text-gray-800 uppercase bg-white focus:outline-none focus:ring-2 focus:ring-orange-50/30 focus:border-orange-400 focus:bg-orange-50/30 transition-all"
            />
          </div>

          {/* DEPOSANT */}
          <div>
            <label className="block mb-2 text-base md:text-lg font-bold text-gray-700">
              Nom et prénom du déposant <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="deposant"
              value={formData.deposant}
              onChange={handleChange}
              placeholder="Nom complet"
              required
              disabled={isLoading}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 font-normal text-gray-800 uppercase bg-white focus:outline-none focus:ring-2 focus:ring-orange-50/30 focus:border-orange-400 focus:bg-orange-50/30 transition-all"
            />
          </div>

          {/* TELEPHONE */}
          <div>
            <label className="block mb-2 text-base md:text-lg font-bold text-gray-700">
              Téléphone <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="telephone"
              value={formData.telephone}
              onChange={handleChange} 
              placeholder="0707070707"
              required
              disabled={isLoading}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 font-normal text-gray-800 uppercase bg-white focus:outline-none focus:ring-2 focus:ring-orange-50/30 focus:border-orange-400 focus:bg-orange-50/30 transition-all"
            />    
          </div>

          {/* DATE ET HEURE */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-base md:text-lg font-bold text-gray-700">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                name="dateEnregistrement"
                value={formData.dateEnregistrement}
                onChange={handleChange}
                required
                disabled={isLoading}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 font-normal text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-orange-50/30 focus:border-orange-400 focus:bg-orange-50/30 transition-all"
              />
            </div>
            <div>
              <label className="block mb-2 text-base md:text-lg font-bold text-gray-700">
                Heure <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                name="heureEnregistrement"
                value={formData.heureEnregistrement}
                onChange={handleChange}
                required
                disabled={isLoading}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 font-normal text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-orange-50/30 focus:border-orange-400 focus:bg-orange-50/30 transition-all"
              />
            </div>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-3 justify-end items-center pt-6 border-t border-gray-100 mt-10">
          <button
            type="button"
            onClick={handleReset}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-red-200 text-red-600 font-bold text-lg hover:bg-red-50 hover:text-red-700 transition-all duration-200 w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X size={18} />
            Annuler
          </button>

          <button
            type="submit"
            disabled={isLoading || isFetchingLists}
            className="flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#E27D24] text-lg text-white font-bold hover:bg-[#d0721f] transition-all duration-200 w-full sm:w-auto shadow-md shadow-orange-500/20 disabled:bg-orange-400 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Traitement...
              </>
            ) : (
              <>
                <Save size={18} />
                Créer le dossier
              </>
            )}
          </button>
        </div>
      </form>

      {/* MODAL SUCCÈS */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-gray-100 flex flex-col items-center text-center">
            
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4 text-green-700">
              <CheckCircle size={40} className="animate-bounce" />
            </div>

            <h1 className="text-xl md:text-2xl font-black text-gray-900 mb-2">
              Le dossier a été bien créé
            </h1>
            <p className="text-sm text-gray-500 mb-6">
              Le dossier N° <span className="font-bold text-gray-700">{formData.numeroDossier}</span> a été enregistré avec succès dans la base de données de la CEI.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-[#E27D24] hover:bg-[#c96a1d] text-white font-bold text-sm rounded-xl shadow-md transition-all"
              >
                <Printer size={16} />
                Imprimer récépissé
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm rounded-xl border border-slate-200 transition-all"
              >
                <RefreshCcw size={16} />
                Nouveau dossier
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}