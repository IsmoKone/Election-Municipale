"use client";

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  UserCheck, 
  FileText, 
  FolderCheck, 
  Settings, 
  Users, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Search, 
  Filter, 
  ChevronRight,
  Menu,
  X,
  Download,
  ShieldAlert,
  Bell,
  Trash2,
  Edit3,
  Plus,
  Eye
} from 'lucide-react';

// --- SIMULATION DES STATISTIQUES GLOBALES ---
const statsGlobales = [
  { label: "Total Dossiers Reçus", valeur: "148", icone: FileText, couleur: "text-blue-600 bg-blue-50" },
  { label: "Dossiers Validés", valeur: "92", icone: CheckCircle2, couleur: "text-emerald-600 bg-emerald-50" },
  { label: "Dossiers Rejetés", valeur: "24", icone: XCircle, couleur: "text-rose-600 bg-rose-50" },
  { label: "En cours d'examen", valeur: "32", icone: Clock, couleur: "text-amber-600 bg-amber-50" },
];

// --- SIMULATION DES NOTIFICATIONS DE CONTRAINTES SYSTEME ---
const notificationsInitiales = [
  {
    id: "notif-1",
    type: "erreur_conseiller",
    titre: "Doublon Conseiller Détecté",
    message: "Le conseiller 'Kouadio Konan Bertin' (CI-01234567) a été saisi sur la liste en cours.",
    dossierBloquant: { id: "CEI-SEN-2026-0712", liste: "Union pour la Prospérité", circonscription: "Bouaké Commune" },
    date: "Il y a 5 min",
    lu: false
  },
  {
    id: "notif-2",
    type: "erreur_attributs",
    titre: "Attributs Déjà Utilisés",
    message: "La couleur (#F59E0B) et le symbole associés sont déjà attribués à un dossier validé.",
    dossierBloquant: { id: "CEI-SEN-2026-0894", liste: "Rassemblement des Démocrates", circonscription: "Abidjan Ville" },
    date: "Il y a 20 min",
    lu: false
  }
];

// --- DONNÉES SIMULÉES INITIALES DES DOSSIERS ---
const dossiersInitial = [
  { 
    id: "CEI-SEN-2026-0894", 
    liste: "Rassemblement des Démocrates", 
    sigle: "RDD", 
    circonscription: "Abidjan Ville", 
    date: "24/06/2026", 
    statut: "En cours", 
    couleur: "#F59E0B",
    conseillers: [
      { id: 1, ordre: 1, nom: "Koffi Amenan", role: "Titulaire", profession: "Enseignante" },
      { id: 2, ordre: 2, nom: "Touré Ibrahim", role: "Titulaire", profession: "Ingénieur" },
      { id: 3, ordre: 3, nom: "Diomandé Massandjé", role: "Suppléant", profession: "Commerçante" }
    ]
  },
  { 
    id: "CEI-SEN-2026-0712", 
    liste: "Union pour la Prospérité", 
    sigle: "UPP", 
    circonscription: "Bouaké Commune", 
    date: "23/06/2026", 
    statut: "Validé", 
    couleur: "#10B981",
    conseillers: [
      { id: 1, ordre: 1, nom: "Kouadio Konan Bertin", role: "Titulaire", profession: "Avocat" },
      { id: 2, ordre: 2, nom: "Yao N'guessan", role: "Suppléant", profession: "Agriculteur" }
    ]
  },
  { 
    id: "CEI-SEN-2026-0901", 
    liste: "Alliance Progressiste", 
    sigle: "AP", 
    circonscription: "Yamoussoukro", 
    date: "24/06/2026", 
    statut: "Rejeté", 
    couleur: "#EF4444",
    conseillers: []
  }
];

export default function AdminDashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifBoxOpen, setNotifBoxOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  
  // États de gestion des données
  const [dossiers, setDossiers] = useState(dossiersInitial);
  const [notifications, setNotifications] = useState(notificationsInitiales);
  
  // États pour la modale d'édition de dossier
  const [selectedDossier, setSelectedDossier] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // États pour l'ajout/édition rapide d'un conseiller dans la modale
  const [newConseiller, setNewConseiller] = useState({ ordre: '', nom: '', role: 'Titulaire', profession: '' });

  const adminName = "Super Administrateur";
  const nonLuCount = notifications.filter(n => !n.lu).length;

  const menuItems = [
    { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard, href: "#" },
    { id: "saisie", label: "Saisie & Numérisation", icon: FileText, href: "#" },
    { id: "verification", label: "Pupitre de Vérification", icon: UserCheck, href: "#" },
    { id: "arbitrage", label: "Décisions & Arbitrages", icon: FolderCheck, href: "#" },
    { id: "utilisateurs", label: "Gestion des Opérateurs", icon: Users, href: "#" },
    { id: "configuration", label: "Configuration Système", icon: Settings, href: "#" },
  ];

  // --- ACTIONS DOSSIER ---
  const handleOpenDossier = (dossier: any) => {
    setSelectedDossier(JSON.parse(JSON.stringify(dossier))); // Copie profonde pour édition temporaire
    setIsModalOpen(true);
  };

  const handleUpdateDossierChamp = (champ: string, valeur: any) => {
    setSelectedDossier({ ...selectedDossier, [champ]: valeur });
  };

  const handleAddConseiller = () => {
    if (!newConseiller.nom || !newConseiller.ordre) return;
    const misAJourConseillers = [
      ...selectedDossier.conseillers, 
      { id: Date.now(), ordre: parseInt(newConseiller.ordre), nom: newConseiller.nom, role: newConseiller.role, profession: newConseiller.profession }
    ].sort((a, b) => a.ordre - b.ordre); // Tri automatique par numéro d'ordre indispensable

    setSelectedDossier({ ...selectedDossier, conseillers: misAJourConseillers });
    setNewConseiller({ ordre: '', nom: '', role: 'Titulaire', profession: '' });
  };

  const handleRemoveConseiller = (id: number) => {
    const misAJourConseillers = selectedDossier.conseillers.filter((c: any) => c.id !== id);
    setSelectedDossier({ ...selectedDossier, conseillers: misAJourConseillers });
  };

  const handleSauvegarderDossier = () => {
    setDossiers(dossiers.map(d => d.id === selectedDossier.id ? selectedDossier : d));
    setIsModalOpen(false);
    setSelectedDossier(null);
  };

  const handleMarquerToutLu = () => {
    setNotifications(notifications.map(n => ({ ...n, lu: true })));
  };

  const dossiersFiltres = dossiers.filter(d => 
    d.liste.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.sigle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.circonscription.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 font-sans flex text-slate-800 relative overflow-hidden">
      
      {/* ================= BARRE LATÉRALE (SIDEBAR) ================= */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out flex flex-col justify-between
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:h-screen
      `}>
        <div>
          <div className="h-20 flex items-center px-4 bg-slate-950 gap-3 border-b border-slate-800">
            <div className="relative w-10 h-10 bg-white rounded-md p-1 flex items-center justify-center">
              <span className="font-black text-xs text-slate-900">CEI</span>
            </div>
            <div>
              <p className="text-[9px] font-bold text-amber-500 uppercase tracking-wider">Espace Contrôle</p>
              <h1 className="text-xs font-black tracking-tight text-slate-200">CEI ADMIN CONSOLE</h1>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden ml-auto p-1 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 bg-slate-900/50 border-b border-slate-800 flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-black text-xs">SA</div>
            <div>
              <p className="text-xs font-bold text-slate-200">{adminName}</p>
              <span className="text-[10px] bg-red-500/20 text-red-400 font-bold px-1.5 py-0.5 rounded border border-red-500/30 inline-flex items-center gap-1 mt-0.5">
                <ShieldAlert className="w-2.5 h-2.5" /> Accès Total
              </span>
            </div>
          </div>
{/* 
          <nav className="p-4 space-y-1">
            <p className="text-[9px] uppercase font-bold text-slate-500 px-2 mb-2">Navigation Générale</p>
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => { setActiveMenu(item.id); setSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-bold transition ${
                    activeMenu === item.id 
                      ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/10" 
                      : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <IconComponent className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className={`w-3 h-3 opacity-50 ${activeMenu === item.id ? "text-slate-950" : "text-slate-500"}`} />
                </button>
              );
            })}
          </nav> */}
        </div>
        <div className="p-4 border-t border-slate-800 text-[10px] text-slate-500 text-center bg-slate-950">
          CEI Côte d'Ivoire &copy; 2026
        </div>
      </aside>

      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-40 bg-black/40 lg:hidden" />}

      {/* ================= CONTENU PRINCIPAL ================= */}
      <div className="flex-1 flex flex-col h-screen overflow-y-auto">
        
        {/* TOPBAR AVEC CENTRALE DE MESSAGERIE NOTIFICATIONS */}
        <header className="h-20 bg-white border-b border-gray-200 shadow-sm px-4 lg:px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-base font-black text-slate-800 capitalize">{activeMenu.replace('_', ' ')}</h2>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">Pilotage et contrôle des contraintes réglementaires</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* BOUTON BOITE DE MESSAGERIE / NOTIFICATIONS */}
            <div className="relative">
              <button 
                onClick={() => setNotifBoxOpen(!notifBoxOpen)} 
                className={`p-2.5 rounded-full border transition relative ${notifBoxOpen ? 'bg-amber-50 text-amber-600 border-amber-300' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
              >
                <Bell className="w-5 h-5" />
                {nonLuCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                    {nonLuCount}
                  </span>
                )}
              </button>

              {/* PANNEAU BOITE DE MESSAGERIE CONTRAINTES SYSTEME */}
              {notifBoxOpen && (
                <div className="absolute right-0 mt-3 w-96 bg-white rounded-xl shadow-xl border border-slate-200 z-50 overflow-hidden text-xs">
                  <div className="p-3 bg-slate-900 text-white flex justify-between items-center">
                    <span className="font-bold flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-amber-400" /> Boite des alertes réglementaires
                    </span>
                    {nonLuCount > 0 && (
                      <button onClick={handleMarquerToutLu} className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded font-medium">
                        Tout marquer lu
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-slate-400 font-medium">Aucun message de contrainte système.</div>
                    ) : (
                      notifications.map((notif) => (
                        <div key={notif.id} className={`p-3.5 transition hover:bg-slate-50 ${!notif.lu ? 'bg-amber-50/40' : ''}`}>
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <span className="font-bold text-slate-900 inline-flex items-center gap-1">
                              <span className={`w-1.5 h-1.5 rounded-full ${notif.type === 'erreur_conseiller' ? 'bg-rose-500' : 'bg-amber-500'}`} />
                              {notif.titre}
                            </span>
                            <span className="text-[10px] text-slate-400 font-medium">{notif.date}</span>
                          </div>
                          <p className="text-slate-600 leading-normal mb-2 font-medium">{notif.message}</p>
                          
                          {/* Affichage du dossier en question dans le message */}
                          <div className="bg-slate-100 border border-slate-200 p-2 rounded text-[11px] text-slate-700 space-y-0.5">
                            <p className="font-bold text-slate-900">Dossier Source : <span className="font-mono">{notif.dossierBloquant.id}</span></p>
                            <p>Liste : <span className="font-semibold">{notif.dossierBloquant.liste}</span></p>
                            <p>Circonscription : <span>{notif.dossierBloquant.circonscription}</span></p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600">
              <span className="h-2 w-2 rounded-full bg-emerald-500 mr-2"></span>
              Serveur MySQL Connecté
            </div>
          </div>
        </header>

        {/* BODY DU DASHBOARD */}
        <main className="p-4 lg:p-6 space-y-6 flex-1">
          
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statsGlobales.map((stat, idx) => {
              const IconStat = stat.icone;
              return (
                <div key={idx} className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tight">{stat.label}</p>
                    <p className="text-2xl font-black text-slate-800">{stat.valeur}</p>
                  </div>
                  <div className={`p-3 rounded-xl ${stat.couleur}`}>
                    <IconStat className="w-5 h-5" />
                  </div>
                </div>
              );
            })}
          </section>

          <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 flex flex-col md:flex-row gap-3 justify-between items-center">
            <div className="relative w-full md:w-80">
              <input 
                type="text" 
                placeholder="Rechercher un dossier, un parti, un sigle..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg pl-9 pr-4 py-2 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <button className="flex items-center gap-1.5 bg-slate-50 border border-slate-300 px-3 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100">
                <Filter className="w-3.5 h-3.5" /> Filtrer
              </button>
              <button className="flex items-center gap-1.5 bg-slate-900 text-white px-3 py-2 rounded-lg text-xs font-bold hover:bg-slate-800">
                <Download className="w-3.5 h-3.5" /> Exporter Excel
              </button>
            </div>
          </section>

          {/* TABLEAU DES DOSSIERS DE CANDIDATURES */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="text-xs font-black uppercase text-slate-700 tracking-wide">Registre des Candidatures de Listes</h3>
              <span className="text-[10px] bg-slate-200 text-slate-700 font-bold px-2 py-0.5 rounded-full">Actualisé en direct</span>
            </div>

            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-200">
                <thead>
                  <tr className="bg-slate-100 text-slate-400 font-black uppercase text-[10px] border-b border-slate-200">
                    <th className="py-3 px-4">Code Dossier</th>
                    <th className="py-3 px-4">Identité de la Liste</th>
                    <th className="py-3 px-4">Circonscription</th>
                    <th className="py-3 px-4 text-center">Conseillers inscrits</th>
                    <th className="py-3 px-4">Date Dépôt</th>
                    <th className="py-3 px-4">Statut</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
                  {dossiersFiltres.map((dossier) => (
                    <tr key={dossier.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3 px-4 font-mono font-bold text-slate-900">{dossier.id}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: dossier.couleur }} />
                          <div>
                            <span className="font-bold text-slate-800 block">{dossier.liste}</span>
                            <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">{dossier.sigle}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-600">{dossier.circonscription}</td>
                      <td className="py-3 px-4 text-center font-bold text-slate-900">{dossier.conseillers.length} inscrits</td>
                      <td className="py-3 px-4 text-slate-500">{dossier.date}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          dossier.statut === "Validé" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                          dossier.statut === "Rejeté" ? "bg-rose-50 text-rose-700 border border-rose-200" :
                          "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${dossier.statut === "Validé" ? "bg-emerald-500" : dossier.statut === "Rejeté" ? "bg-rose-500" : "bg-amber-500"}`} />
                          {dossier.statut}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button 
                          onClick={() => handleOpenDossier(dossier)}
                          className="text-[11px] font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 px-3 py-1 rounded transition flex items-center gap-1 ml-auto"
                        >
                          <Eye className="w-3 h-3" /> Ouvrir & Gérer
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>

      {/* ================= MODALE INTERACTIVE DE CONSULTATION ET MODIFICATION COMPLETES (CRUD) ================= */}
      {isModalOpen && selectedDossier && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden text-xs">
            
            {/* Header de la Modale */}
            <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-amber-400">Examen et Modifications Dossier</span>
                <h3 className="text-sm font-black font-mono">{selectedDossier.id}</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white p-1 bg-slate-800 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Corps de la Modale scrollable */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-slate-50">
              
              {/* SECTION 1 : ATTRIBUTS GENERAUX DU DOSSIER */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-4">
                <h4 className="font-black uppercase text-slate-700 border-b pb-2 text-[11px]">1. Identité Générale de la Liste</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-slate-500 font-bold mb-1">Nom de la Liste</label>
                    <input 
                      type="text" 
                      value={selectedDossier.liste}
                      onChange={(e) => handleUpdateDossierChamp('liste', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded p-2 font-bold focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 font-bold mb-1">Sigle / Parti</label>
                    <input 
                      type="text" 
                      value={selectedDossier.sigle}
                      onChange={(e) => handleUpdateDossierChamp('sigle', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded p-2 font-mono font-bold uppercase focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-500 font-bold mb-1">Circonscription</label>
                    <input 
                      type="text" 
                      value={selectedDossier.circonscription}
                      onChange={(e) => handleUpdateDossierChamp('circonscription', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded p-2 font-bold focus:ring-2 focus:ring-amber-500 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-slate-500 font-bold mb-1">Couleur officielle de la liste</label>
                    <div className="flex gap-2 items-center">
                      <input 
                        type="color" 
                        value={selectedDossier.couleur}
                        onChange={(e) => handleUpdateDossierChamp('couleur', e.target.value)}
                        className="w-10 h-8 border border-slate-300 rounded cursor-pointer"
                      />
                      <span className="font-mono font-bold text-slate-600">{selectedDossier.couleur}</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-500 font-bold mb-1">Statut d'arbitrage CEI</label>
                    <select 
                      value={selectedDossier.statut}
                      onChange={(e) => handleUpdateDossierChamp('statut', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded p-2 font-bold focus:ring-2 focus:ring-amber-500 outline-none"
                    >
                      <option value="En cours">En cours d'examen</option>
                      <option value="Validé">Validé / Conforme</option>
                      <option value="Rejeté">Rejeté / Non conforme</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* SECTION 2 : MEMBRES CONSEILLERS (AVEC NUMERO D'ORDRE) */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-4">
                <h4 className="font-black uppercase text-slate-700 border-b pb-2 text-[11px]">2. Liste Nominative des Conseillers de la Liste</h4>
                
                {/* Formulaire d'insertion rapide de conseiller */}
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg grid grid-cols-1 sm:grid-cols-4 gap-2 items-end">
                  <div>
                    <label className="block text-[10px] text-slate-500 font-bold mb-0.5">N° Ordre *</label>
                    <input 
                      type="number" 
                      placeholder="Ex: 1"
                      value={newConseiller.ordre}
                      onChange={(e) => setNewConseiller({...newConseiller, ordre: e.target.value})}
                      className="w-full bg-white border border-slate-300 rounded px-2 py-1.5 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 font-bold mb-0.5">Nom & Prénoms *</label>
                    <input 
                      type="text" 
                      placeholder="Nom du candidat"
                      value={newConseiller.nom}
                      onChange={(e) => setNewConseiller({...newConseiller, nom: e.target.value})}
                      className="w-full bg-white border border-slate-300 rounded px-2 py-1.5 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 font-bold mb-0.5">Type Mandat</label>
                    <select 
                      value={newConseiller.role}
                      onChange={(e) => setNewConseiller({...newConseiller, role: e.target.value})}
                      className="w-full bg-white border border-slate-300 rounded px-2 py-1.5 font-bold"
                    >
                      <option value="Titulaire">Titulaire</option>
                      <option value="Suppléant">Suppléant</option>
                    </select>
                  </div>
                  <button 
                    onClick={handleAddConseiller}
                    className="w-full bg-slate-900 text-white font-bold px-3 py-1.5 rounded hover:bg-slate-800 transition flex items-center justify-center gap-1 text-[11px]"
                  >
                    <Plus className="w-3.5 h-3.5" /> Insérer le candidat
                  </button>
                </div>

                {/* Tableau interne des conseillers */}
                <div className="border border-slate-100 rounded-lg overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-500 font-bold text-[10px] border-b border-slate-200">
                        <th className="py-2 px-3 w-20">N° d'Ordre</th>
                        <th className="py-2 px-3">Nom Complet du Candidat</th>
                        <th className="py-2 px-3">Type</th>
                        <th className="py-2 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {selectedDossier.conseillers.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="py-4 text-center text-slate-400 italic">Aucun conseiller enregistré sur cette liste.</td>
                        </tr>
                      ) : (
                        selectedDossier.conseillers.map((c: any) => (
                          <tr key={c.id} className="hover:bg-slate-50/60">
                            <td className="py-2 px-3 font-mono font-black text-slate-900 text-center bg-slate-50">{c.ordre}</td>
                            <td className="py-2 px-3 font-bold text-slate-800">{c.nom}</td>
                            <td className="py-2 px-3">
                              <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${c.role === 'Titulaire' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'}`}>
                                {c.role}
                              </span>
                            </td>
                            <td className="py-2 px-3 text-right">
                              <button 
                                onClick={() => handleRemoveConseiller(c.id)}
                                className="text-rose-600 hover:text-rose-800 p-1 rounded hover:bg-rose-50 transition"
                                title="Supprimer ce conseiller"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Actions de validation et mise à jour finale de la modale */}
            <div className="bg-slate-100 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-[10px] text-slate-500">Vérifiez les données avant de sauvegarder. Les modifications seront prises en compte immédiatement.</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-3 py-2 rounded-lg bg-slate-200 text-slate-700 font-bold hover:bg-slate-300 transition text-[11px]"
                >
                  Fermer
                </button>
                <button
                  onClick={handleSauvegarderDossier}
                  className="px-3 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold hover:bg-amber-600 transition text-[11px]"
                >
                  Enregistrer les modifications
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
