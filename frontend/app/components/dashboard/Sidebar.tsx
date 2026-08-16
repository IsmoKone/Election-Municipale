"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation"; 
import Image from "next/image"; 
import { ChevronDown, Settings, LogOut, X } from "lucide-react";

// Type NavItem
export type NavItem = {
  label: string;
  icon: React.ReactNode;
  href: string;
  badge?: number;
};

type SidebarProps = {
  open: boolean;
  onClose: () => void;
  navItems: NavItem[];
};

export default function Sidebar({ open, onClose, navItems }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter(); 

  // Fonction de gestion de la déconnexion
  const handleLogout = () => {
    // 1. Force l'expiration du cookie pour le middleware (bloque le retour en arrière)
    document.cookie = "isLoggedIn=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";

    // 2. Nettoie les stockages locaux par sécurité
    localStorage.clear();
    sessionStorage.clear(); 

    // 3. Redirige immédiatement l'utilisateur vers la page de login par défaut
    router.push("/");
  };

  return (
    <>
      {/* Overlay mobile */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:relative z-50 md:z-auto
          top-0 left-0 h-full
          w-72 md:w-64
          bg-[#0f1c3f]
          flex flex-col shadow-2xl
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="relative w-50 h-50 flex-shrink-0 bg-white rounded-2xl p-1 shadow-lg overflow-hidden flex items-center justify-center">
              <Image 
                src="/logo cei.png" 
                alt="Logo CEI" 
                width={60} 
                height={60} 
                className="object-contain"
                priority
              />
            </div>

            <div>
              <p className="text-white font-bold text-sm">Commission</p>
              <p className="text-blue-300 text-[10px] uppercase tracking-widest">
                Électorale
              </p>
            </div>
          </div>

          <button onClick={onClose} className="md:hidden text-white">
            <X size={20} />
          </button>
        </div>

        {/* ADMIN */}
        <div className="px-5 py-3 flex items-center gap-3 border-b border-white/10">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
            AD
          </div>

          <div className="min-w-0">
            <p className="text-white text-xs font-semibold truncate">
              Admin Général
            </p>
            <p className="text-slate-400 text-[10px] truncate">
              admin@cei.ci
            </p>
          </div>

          <ChevronDown size={14} className="text-slate-400 ml-auto" />
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all
                  ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
              >
                <span>{item.icon}</span>

                <span className="text-sm font-medium flex-1">
                  {item.label}
                </span>

                {item.badge && (
                  <span className="text-[10px] bg-rose-500 text-white w-5 h-5 flex items-center justify-center rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* FOOTER */}
        <div className="border-t border-white/10 p-3 space-y-1">
          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 px-3 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5"
          >
            <Settings size={18} />
            <span className="text-sm">Paramètres</span>
          </Link>

          <button 
            onClick={handleLogout} 
            className="flex items-center gap-3 px-3 py-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 w-full"
          >
            <LogOut size={18} />
            <span className="text-sm">Déconnexion</span>
          </button>
        </div>
      </aside>
    </>
  );
}