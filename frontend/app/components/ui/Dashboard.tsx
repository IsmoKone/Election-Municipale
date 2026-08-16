"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Inbox, Users, Building2, MapPin, Map,
  Layers, Home, Flag, Shield, Settings, Bell, Search,
  ChevronDown, TrendingUp, FileCheck, FileX, FileClock,
  Upload, Menu, X, LogOut, ChevronRight, MoreHorizontal,
  FileText, ArrowUpRight, Download
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────
// Ajout d'une propriété href pour dynamiser les liens
type NavItem = { label: string; icon: React.ReactNode; href: string; badge?: number };

// ─── Data ────────────────────────────────────────────────
const kpis = [
  { label: "Total Dossiers", value: "100", trend: "+12%", color: "from-blue-600 to-blue-500", icon: <FileText size={22} />, light: "bg-blue-50 text-blue-600" },
  { label: "Créés par jour", value: "40", trend: "+5%", color: "from-emerald-600 to-emerald-500", icon: <TrendingUp size={22} />, light: "bg-emerald-50 text-emerald-600" },
  { label: "Dossiers analysés", value: "20", trend: "+8%", color: "from-violet-600 to-violet-500", icon: <FileCheck size={22} />, light: "bg-violet-50 text-violet-600" },
  { label: "Dossiers validés", value: "40", trend: "+3%", color: "from-amber-500 to-amber-400", icon: <FileCheck size={22} />, light: "bg-amber-50 text-amber-600" },
  { label: "Dossiers rejetés", value: "05", trend: "-2%", color: "from-rose-600 to-rose-500", icon: <FileX size={22} />, light: "bg-rose-50 text-rose-600" },
  { label: "En attente", value: "05", trend: "0%", color: "from-slate-600 to-slate-500", icon: <FileClock size={22} />, light: "bg-slate-50 text-slate-600" },
];

const barData = [
  { day: "Lun", val: 30 },
  { day: "Mar", val: 65 },
  { day: "Mer", val: 20 },
  { day: "Jeu", val: 45 },
  { day: "Ven", val: 80 },
  { day: "Sam", val: 55 },
];

const tableData = [
  { id: "D-0041", reg: "Abidjan", cir: "Cocody", parti: "RHDP", indiv: "Koné A.", interpose: "Non", statut: "Validé" },
  { id: "D-0042", reg: "Yamoussoukro", cir: "Centre", parti: "PDCI", indiv: "Bamba S.", interpose: "Oui", statut: "En attente" },
  { id: "D-0043", reg: "Bouaké", cir: "Nord", parti: "EDS", indiv: "Traoré M.", interpose: "Non", statut: "Rejeté" },
  { id: "D-0044", reg: "San-Pédro", cir: "Sud-Ouest", parti: "RHDP", indiv: "Diallo F.", interpose: "Non", statut: "Validé" },
  { id: "D-0045", reg: "Daloa", border: "Centre-Ouest", parti: "PDCI", indiv: "Ouattara J.", interpose: "Oui", statut: "En attente" },
];

// URLs nettoyées et adaptées pour une structure Next.js standard
const navItems: NavItem[] = [
  { label: "Tableau de bord", icon: <LayoutDashboard size={18} />, href: "/dashboard" },
  { label: "Utilisateurs", icon: <Users size={18} />, href: "/dashboard/users", badge: 3 },
  { label: "Box de réception", icon: <Inbox size={18} />, href: "/dashboard/inbox", badge: 12 },
  { label: "Commissions", icon: <Building2 size={18} />, href: "/dashboard/commissions" },
  { label: "Groupements/Partis", icon: <Flag size={18} />, href: "/dashboard/partis" },
  { label: "Circonscriptions", icon: <MapPin size={18} />, href: "/dashboard/circonscriptions" },
  { label: "Région", icon: <Map size={18} />, href: "/dashboard/regions" },
  { label: "Sous-préfecture", icon: <Layers size={18} />, href: "/dashboard/sous-prefectures" },
  { label: "CEL", icon: <Shield size={18} />, href: "/dashboard/cel" },
  { label: "Commune", icon: <Home size={18} />, href: "/dashboard/communes" },
  { label: "Actions", icon: <ChevronRight size={18} />, href: "/dashboard/actions" },
  { label: "Rôles & Permissions", icon: <Shield size={18} />, href: "/dashboard/permissions" },
];

const statusStyle: Record<string, string> = {
  Validé: "bg-emerald-100 text-emerald-700",
  Rejeté: "bg-rose-100 text-rose-700",
  "En attente": "bg-amber-100 text-amber-700",
};

// ─── Donut Chart ─────────────────────────────────────────
function DonutChart() {
  const segments = [
    { label: "Validés", value: 40, color: "#2563eb" },
    { label: "En vérification", value: 35, color: "#7c3aed" },
    { label: "En attente", value: 15, color: "#f59e0b" },
    { label: "Rejetés", value: 10, color: "#e11d48" },
  ];
  const total = 100;
  let cumulative = 0;
  const r = 52, cx = 70, cy = 70;
  const circ = 2 * Math.PI * r;

  return (
    <div className="flex flex-col items-center">
      <svg width="140" height="140" viewBox="0 0 140 140">
        {segments.map((s, i) => {
          const pct = s.value / total;
          const offset = circ * (1 - pct);
          const rotation = (cumulative / total) * 360 - 90;
          cumulative += s.value;
          return (
            <circle
              key={i}
              cx={cx} cy={cy} r={r}
              fill="none"
              stroke={s.color}
              strokeWidth="16"
              strokeDasharray={`${circ * pct} ${circ * (1 - pct)}`}
              strokeDashoffset={circ * 0.25}
              transform={`rotate(${rotation} ${cx} ${cy})`}
              style={{ transition: "stroke-dasharray 0.6s ease" }}
            />
          );
        })}
        <text x={cx} y={cy - 6} textAnchor="middle" className="text-2xl font-bold" fill="#1e293b" fontSize="22" fontWeight="700">100</text>
        <text x={cx} y={cy + 12} textAnchor="middle" fill="#94a3b8" fontSize="10">dossiers</text>
      </svg>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-3 w-full">
        {segments.map((s, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: s.color }} />
            <span className="text-xs text-slate-500 truncate">{s.label}</span>
            <span className="ml-auto text-xs font-semibold text-slate-700">{s.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Bar Chart ────────────────────────────────────────────
function BarChart() {
  const max = Math.max(...barData.map(d => d.val));
  return (
    <div className="flex items-end gap-3 h-32 w-full mt-2">
      {barData.map((d, i) => (
        <div key={i} className="flex flex-col items-center gap-1 flex-1">
          <span className="text-[10px] font-semibold text-slate-500">{d.val}</span>
          <div className="w-full rounded-t-lg bg-blue-100 relative overflow-hidden" style={{ height: `${(d.val / max) * 96}px` }}>
            <div
              className="absolute bottom-0 left-0 right-0 rounded-t-lg bg-linear-to-t from-blue-700 to-blue-400"
              style={{ height: "100%", transition: "height 0.6s ease" }}
            />
          </div>
          <span className="text-[10px] text-slate-400">{d.day}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────
export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Utilisation de usePathname pour savoir dynamiquement sur quelle page on se trouve
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden" style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>

      {/* ── Sidebar ── */}
      <aside className={`${sidebarOpen ? "w-64" : "w-0 overflow-hidden"} transition-all duration-300 bg-[#0f1c3f] flex flex-col shrink-0 shadow-2xl`}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
          <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center shadow-lg">
            <span className="text-white font-black text-sm">CEI</span>
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">Commission</p>
            <p className="text-blue-300 text-[10px] uppercase tracking-widest">Électorale</p>
          </div>
        </div>

        {/* Admin tag */}
        <div className="px-5 py-3 flex items-center gap-3 border-b border-white/10">
          <div className="w-8 h-8 rounded-full bg-linear-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">AD</div>
          <div className="min-w-0">
            <p className="text-white text-xs font-semibold truncate">Admin Général</p>
            <p className="text-slate-400 text-[10px] truncate">admin@cei.ci</p>
          </div>
          <ChevronDown size={14} className="text-slate-400 ml-auto shrink-0" />
        </div>

        {/* Nav dynamique convertie en composants Link */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5 scrollbar-thin">
          {navItems.map((item) => {
            // Le lien est actif si l'URL actuelle correspond au href du bouton
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-150 group
                  ${isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
                    : "text-slate-400 hover:bg-white/8 hover:text-white"}`}
              >
                <span className={isActive ? "text-white" : "text-slate-500 group-hover:text-blue-400"}>
                  {item.icon}
                </span>
                <span className="text-[13px] font-medium flex-1">{item.label}</span>
                {item.badge && (
                  <span className="text-[10px] font-bold bg-rose-500 text-white rounded-full w-5 h-5 flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-3 py-4 border-t border-white/10 space-y-0.5">
          <Link href="/dashboard/settings" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-white/8 hover:text-white transition-all">
            <Settings size={18} />
            <span className="text-[13px] font-medium">Paramètres</span>
          </Link>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-rose-500/20 hover:text-rose-400 transition-all">
            <LogOut size={18} />
            <span className="text-[13px] font-medium">Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* ── Topbar ── */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center px-5 gap-4 shadow-sm shrink-0">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Search */}
          <div className="flex-1 max-w-md relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher un dossier, candidat..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
            />
          </div>

          <div className="ml-auto flex items-center gap-2">
            {/* Breadcrumb dynamique basé sur l'URL */}
            <span className="hidden md:flex items-center gap-1.5 text-xs text-slate-400 mr-3">
              <span>Admin</span><ChevronRight size={12} />
              <span className="text-slate-700 font-medium">
                {navItems.find(item => item.href === pathname)?.label || "Tableau de bord"}
              </span>
            </span>

            {/* Notif */}
            <button className="relative p-2 rounded-xl hover:bg-slate-100 text-slate-500 transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
            </button>

            {/* Profile */}
            <div className="flex items-center gap-2 pl-3 ml-1 border-l border-slate-100 cursor-pointer hover:bg-slate-50 rounded-xl px-3 py-1.5 transition-colors">
              <div className="w-8 h-8 rounded-full bg-linear-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold">AD</div>
              <div className="hidden md:block">
                <p className="text-xs font-semibold text-slate-700">Admin</p>
                <p className="text-[10px] text-slate-400">Super Admin</p>
              </div>
              <ChevronDown size={14} className="text-slate-400" />
            </div>
          </div>
        </header>

        {/* ── Content ── */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* Page title */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-slate-800">
                {navItems.find(item => item.href === pathname)?.label || "Tableau de bord"}
              </h1>
              <p className="text-sm text-slate-400 mt-0.5">Bienvenue · Jeudi 4 Juin 2026</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs bg-blue-50 text-blue-600 font-semibold px-3 py-1.5 rounded-xl border border-blue-100">Élections Municipales 2026</span>
            </div>
          </div>

          {/* On n'affiche le dashboard complet (Statistiques et Tableaux) que si on est sur la page principale */}
          {pathname === "/dashboard" || pathname === "/" ? (
            <>
              {/* ── KPI Cards ── */}
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
                {kpis.map((k, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-md transition-shadow group"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${k.light}`}>
                        {k.icon}
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${k.trend.startsWith("+") ? "bg-emerald-50 text-emerald-600" : k.trend.startsWith("-") ? "bg-rose-50 text-rose-600" : "bg-slate-50 text-slate-500"}`}>
                        {k.trend}
                      </span>
                    </div>
                    <p className="text-2xl font-black text-slate-800 leading-none">{k.value}</p>
                    <p className="text-[11px] text-slate-400 mt-1 font-medium leading-tight">{k.label}</p>
                  </div>
                ))}
              </div>

              {/* ── Charts Row ── */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Donut */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="font-bold text-slate-800 text-sm">Évolution du traitement</h2>
                      <p className="text-xs text-slate-400">Répartition des dossiers</p>
                    </div>
                    <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400"><MoreHorizontal size={16} /></button>
                  </div>
                  <DonutChart />
                </div>

                {/* Bar */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h2 className="font-bold text-slate-800 text-sm">Dossiers par jour</h2>
                      <p className="text-xs text-slate-400">Cette semaine</p>
                    </div>
                    <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 rounded-xl px-2.5 py-1">
                      <ArrowUpRight size={13} />
                      <span className="text-[11px] font-bold">+18%</span>
                    </div>
                  </div>
                  <BarChart />
                </div>
              </div>

              {/* ── Table ── */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                  <div>
                    <h2 className="font-bold text-slate-800 text-sm">Liste des candidatures</h2>
                    <p className="text-xs text-slate-400 mt-0.5">Saisie · Vérification · Numérotation</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-2 bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-semibold rounded-xl border border-slate-200 transition-colors">
                      <Download size={13} />
                      Export Excel
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-sm transition-colors">
                      <Upload size={13} />
                      Import Excel
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-slate-50">
                        {["N° Dossier", "Région", "Circonscription", "Parti Politique", "Individu", "Interposé", "Statut", ""].map((h) => (
                          <th key={h} className="text-left px-4 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {tableData.map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50/80 transition-colors group">
                          <td className="px-4 py-3.5">
                            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">{row.id}</span>
                          </td>
                          <td className="px-4 py-3.5 text-xs text-slate-700 font-medium">{row.reg}</td>
                          <td className="px-4 py-3.5 text-xs text-slate-500">{row.cir}</td>
                          <td className="px-4 py-3.5 text-xs text-slate-700">{row.parti}</td>
                          <td className="px-4 py-3.5 text-xs text-slate-700">{row.indiv}</td>
                          <td className="px-4 py-3.5">
                            <span className={`text-[10px] font-semibold px-2 py-1 rounded-full ${row.interpose === "Oui" ? "bg-rose-50 text-rose-600" : "bg-slate-100 text-slate-500"}`}>
                              {row.interpose}
                            </span>
                          </td>
                          <td className="px-4 py-3.5">
                            <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${statusStyle[row.statut]}`}>
                              {row.statut}
                            </span>
                          </td>
                          <td className="px-4 py-3.5">
                            <button className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 transition-all">
                              <MoreHorizontal size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between">
                  <p className="text-xs text-slate-400">Affichage de <strong className="text-slate-600">5</strong> sur <strong className="text-slate-600">100</strong> dossiers</p>
                  <div className="flex gap-1">
                    {[1, 2, 3, "..."].map((p, i) => (
                      <button key={i} className={`w-7 h-7 text-xs rounded-lg font-medium transition-colors ${p === 1 ? "bg-blue-600 text-white" : "hover:bg-slate-100 text-slate-500"}`}>{p}</button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* Contenu vide générique pour les autres sous-pages (ex: /dashboard/users) */
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-100 shadow-sm">
              <p className="text-slate-400 text-sm">Le contenu de la page est en cours de chargement ou vide...</p>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}