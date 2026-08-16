// import { navItems } from "@/lib/dashboard-data";
// import { ChevronDown } from "lucide-react";

// {/* ── Sidebar ── */}
// <aside className={`${sidebarOpen ? "w-64" : "w-0 overflow-hidden"} transition-all duration-300 bg-[#0f1c3f] flex flex-col shrink-0 shadow-2xl`}>

//   {/* Logo */}
//   <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
//     <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center shadow-lg">
//       <span className="text-white font-black text-sm">CEI</span>
//     </div>
//     <div>
//       <p className="text-white font-bold text-sm leading-tight">Commission</p>
//       <p className="text-blue-300 text-[10px] uppercase tracking-widest">Électorale</p>
//     </div>
//   </div>

//   {/* Admin tag */}
//   <div className="px-5 py-3 flex items-center gap-3 border-b border-white/10">
//     <div className="w-8 h-8 rounded-full bg-linear-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
//       AD
//     </div>
//     <div className="min-w-0">
//       <p className="text-white text-xs font-semibold truncate">Admin Général</p>
//       <p className="text-slate-400 text-[10px] truncate">admin@cei.ci</p>
//     </div>
//     <ChevronDown size={14} className="text-slate-400 ml-auto shrink-0" />
//   </div>

//   {/* NAVIGATION */}
//   <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5 scrollbar-thin">
//     {navItems.map((item) => {
//       const isActive = pathname === item.href;

//       return (
//         <Link
//           key={item.label}
//           href={item.href}
//           className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group
//             ${isActive
//               ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
//               : "text-slate-400 hover:bg-white/8 hover:text-white"}`}
//         >
//           <span className={isActive ? "text-white" : "text-slate-500 group-hover:text-blue-400"}>
//             {item.icon}
//           </span>

//           <span className="text-[13px] font-medium flex-1">
//             {item.label}
//           </span>

//           {item.badge && (
//             <span className="text-[10px] font-bold bg-rose-500 text-white rounded-full w-5 h-5 flex items-center justify-center">
//               {item.badge}
//             </span>
//           )}
//         </Link>
//       );
//     })}
//   {/* </nav> */}

//   {/* FOOTER */}
//   <div className="px-3 py-4 border-t border-white/10 space-y-0.5">
//     <Link
//       href="/dashboard/settings"
//       className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-white/8 hover:text-white transition-all"
//     >
//       <Settings size={18} />
//       <span className="text-[13px] font-medium">Paramètres</span>
//     </Link>

//     <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-rose-500/20 hover:text-rose-400 transition-all">
//       <LogOut size={18} />
//       <span className="text-[13px] font-medium">Déconnexion</span>
//     </button>
//   </div>

// </aside>