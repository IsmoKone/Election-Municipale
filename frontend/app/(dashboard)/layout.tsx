"use client";

import { useState } from "react";
// import Sidebar, { NavItem } from "@/components/dashboard/Sidebar";
import {
  LayoutDashboard,
  Users,
  Inbox,
  Building2,
  Flag,
  MapPin,
  Bell,
  AlertTriangle,
  Layers,
  Globe,
  Home,
  Briefcase,
  Eye
} from "lucide-react";
import Sidebar, { NavItem } from "../components/dashboard/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifBoxOpen, setNotifBoxOpen] = useState(false);
  // const [activeMenu, setActiveMenu] = useState("Tableau_de_bord");
  const [nonLuCount, setNonLuCount] = useState(0);
  const [Notification, setNotification] = useState<any[]>([]);

  const handleMarquerToutLu = () => {
    setNonLuCount(0);
    setNotification(Notification.map(n => ({ ...n, lu: true })));
  };

  // Liste des menus (Tableau bien fermé à la fin avec ]; )
  const navItems: NavItem[] = [
    { label: "Tableau de bord", icon: <LayoutDashboard size={18} />, href: "/dashboard" },
    { label: "Utilisateurs", icon: <Users size={18} />, href: "/utilisateur", badge: 3 },
    { label: "Box de réception", icon: <Inbox size={18} />, href: "/boxReception", badge: 12 },
    { label: "Commissions", icon: <Building2 size={18} />, href: "/commission" },
    { label: "Régions", icon: <Globe size={18} />, href: "/region" },
    { label: "Départements", icon: <Layers size={18} />, href: "/departement" },
    { label: "Circonscriptions", icon: <MapPin size={18} />, href: "/circonscriptions" },
    { label: "Sous-préfectures", icon: <Briefcase size={18} />, href: "/sous-prefecture" },
    { label: "Communes", icon: <Home size={18} />, href: "/commune" },
    { label: "Partis", icon: <Flag size={18} />, href: "/partis" },
    { label: "Publications", icon: <Eye size={18} />, href: "/publication" }
  ];

  return (
    <div className="flex h-screen">

      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        navItems={navItems}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col">

        {/* Topbar */}
        <header className="h-20 bg-white border-b border-gray-200 shadow-sm px-4 lg:px-6 flex items-center justify-between shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden"
          >
            ☰
          </button>

          <div className="flex items-center gap-3">
           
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
                    {Notification.length === 0 ? (
                      <div className="p-6 text-center text-slate-400 font-medium">Aucun message de contrainte système.</div>
                    ) : (
                      Notification.map((notif) => (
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
              Admin Connecté
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>

      </div>
    </div>
  );
}