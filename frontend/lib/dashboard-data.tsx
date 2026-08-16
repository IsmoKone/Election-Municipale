import {
  LayoutDashboard,
  Inbox,
  Users,
  Building2,
  MapPin,
  Map,
  Layers,
  Home,
  Flag,
  Shield,
} from "lucide-react";

export const kpis = [
  {
    label: "Total Dossiers",
    value: "100",
    trend: "+12%",
    light: "bg-blue-50 text-blue-600",
  },
  {
    label: "Créés par jour",
    value: "40",
    trend: "+5%",
    light: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Dossiers analysés",
    value: "20",
    trend: "+8%",
    light: "bg-violet-50 text-violet-600",
  },
  {
    label: "Dossiers validés",
    value: "40",
    trend: "+3%",
    light: "bg-amber-50 text-amber-600",
  },
  {
    label: "Dossiers rejetés",
    value: "05",
    trend: "-2%",
    light: "bg-rose-50 text-rose-600",
  },
  {
    label: "En attente",
    value: "05",
    trend: "0%",
    light: "bg-slate-50 text-slate-600",
  },
];

export const navItems = [
  {
    label: "Tableau de bord",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Utilisateurs",
    href: "/dashboard/users",
    icon: Users,
  },
  {
    label: "Box de réception",
    href: "/dashboard/inbox",
    icon: Inbox,
  },
  {
    label: "Commissions",
    href: "/dashboard/commissions",
    icon: Building2,
  },
  {
    label: "Groupements",
    href: "/dashboard/partis",
    icon: Flag,
  },
  {
    label: "Circonscriptions",
    href: "/dashboard/circonscriptions",
    icon: MapPin,
  },
  {
    label: "Régions",
    href: "/dashboard/regions",
    icon: Map,
  },
  {
    label: "Sous-préfectures",
    href: "/dashboard/sous-prefectures",
    icon: Layers,
  },
  {
    label: "CEL",
    href: "/dashboard/cel",
    icon: Shield,
  },
  {
    label: "Communes",
    href: "/dashboard/communes",
    icon: Home,
  },
];