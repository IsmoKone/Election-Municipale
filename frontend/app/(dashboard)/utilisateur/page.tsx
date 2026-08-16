"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Search, UserPlus, Edit2, Trash2, X, Shield, Mail, Calendar, Phone, ChevronLeft, ChevronRight, Users } from "lucide-react";

type RoleType = "Box" | "Saisie" | "Numérisation" | "Vérification" | "Administrateur" | "Super Administrateur" | "Analyse";

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: RoleType;
  status: "Actif" | "Inactif";
  date: string;
}

const ROLES: RoleType[] = ["Box", "Saisie", "Numérisation", "Vérification", "Analyse", "Administrateur", "Super Administrateur"];
const API_URL = "http://localhost:4000/users"; // Ajustez selon l'URL de votre backend NestJS

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isOpen, setIsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState<string>("Tous");
  const [currentPage, setCurrentPage] = useState(1);
  
  const itemsPerPage = 5;

  // État pour le formulaire de création
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Saisie" as RoleType,
    password: "",
  });

  // --- CHARGEMENT DES UTILISATEURS DEPUIS LE BACKEND ---
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Erreur lors de la récupération des utilisateurs");
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Erreur:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // --- 1. CALCUL DES STATISTIQUES (MÉMOÏSÉ) ---
  const stats = useMemo(() => {
    const counts: Record<string, number> = {
      Tous: users.length,
      Box: 0,
      Saisie: 0,
      Numérisation: 0,
      Vérification: 0,
      Analyse: 0,
      Administrateur: 0,
      "Super Administrateur": 0,
    };
    users.forEach(user => {
      if (user.role in counts) {
        counts[user.role]++;
      }
    });
    return counts;
  }, [users]);

  // --- 2. FILTRAGE RECHERCHE + RÔLE ---
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = 
        user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phone?.includes(searchTerm);
      
      const matchesRole = selectedRole === "Tous" || user.role === selectedRole;
      return matchesSearch && matchesRole;
    });
  }, [searchTerm, selectedRole, users]);

  // --- 3. PAGINATION ---
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleRoleFilter = (role: string) => {
    setSelectedRole(role);
    setCurrentPage(1);
  };

  // --- SOUMISSION CRÉATION ---
  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error("Erreur lors de la création");
      
      await fetchUsers(); // Recharger la liste
      setIsOpen(false);
      setFormData({ name: "", email: "", phone: "", role: "Saisie", password: "" });
    } catch (error) {
      console.error("Erreur:", error);
    }
  };

  // --- ACTIONS MODIFIER & SUPPRIMER ---
  const handleOpenEdit = (user: User) => {
    setCurrentUser({ ...user });
    setIsEditOpen(true);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    try {
      const response = await fetch(`${API_URL}/${currentUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentUser),
      });
      if (!response.ok) throw new Error("Erreur lors de la modification");

      await fetchUsers();
      setIsEditOpen(false);
      setCurrentUser(null);
    } catch (error) {
      console.error("Erreur:", error);
    }
  };

  const handleDeleteUser = async (id: number) => {
    if (confirm("Voulez-vous vraiment supprimer cet utilisateur ?")) {
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: "DELETE",
        });
        if (!response.ok) throw new Error("Erreur lors de la suppression");
        await fetchUsers();
      } catch (error) {
        console.error("Erreur:", error);
      }
    }
  };

  const getRoleBadgeColor = (role: RoleType) => {
    switch (role) {
      case "Super Administrateur": return "bg-purple-50 text-purple-700 border-purple-100";
      case "Administrateur": return "bg-blue-50 text-blue-700 border-blue-100";
      case "Vérification": return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "Numérisation": return "bg-orange-50 text-orange-700 border-orange-100";
      case "Saisie": return "bg-cyan-50 text-cyan-700 border-cyan-100";
      case "Box": return "bg-pink-50 text-pink-700 border-pink-100";
      case "Analyse": return "bg-indigo-50 text-indigo-700 border-indigo-100";
      default: return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 text-slate-800">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* --- EN-TÊTE --- */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
              Gestion des utilisateurs
            </h1>
          </div>
        </div>

        {/* --- BLOCS COMPTEURS STATISTIQUES --- */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Utilisateurs</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">{stats.Tous}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Users size={22} />
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Admins & Super Admins</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{stats["Super Administrateur"] + stats.Administrateur}</h3>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Traitement (Saisie/Num.)</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{stats.Saisie + stats.Numérisation}</h3>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Contrôle (Vérif./Analyse)</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{stats.Vérification + stats.Analyse}</h3>
          </div>
        </div>

        {/* --- FILTRES ET RECHERCHE --- */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 space-y-4">
          <div className="flex flex-row items-center justify-between gap-4 w-full">
            <div className="relative max-w-md w-full">
              <div className="absolute top-1/2 left-4 -translate-y-1/2 flex items-center pointer-events-none text-slate-400">
                <Search size={18} />
              </div>
              <input
                type="text"
                placeholder="Rechercher un collaborateur, email, contact..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all placeholder:text-slate-400"
              />
            </div>

            <button
              onClick={() => setIsOpen(true)}
              className="w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-indigo-700 text-white text-sm font-bold rounded-lg shadow-sm transition-all duration-200 transform active:scale-95 whitespace-nowrap"
            >
              <UserPlus size={18} />
              <span className="hidden sm:inline">Nouvel utilisateur</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
            <button
              onClick={() => handleRoleFilter("Tous")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedRole === "Tous" ? "bg-orange-500 text-white shadow-sm" : "bg-slate-50 text-slate-600 hover:bg-slate-100"
              }`}
            >
              Tous ({stats.Tous})
            </button>
            {ROLES.map((role) => (
              <button
                key={role}
                onClick={() => handleRoleFilter(role)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  selectedRole === role ? "bg-orange-500 text-white shadow-sm" : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {role}
                <span className={`inline-flex px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                  selectedRole === role ? "bg-indigo-700 text-white" : "bg-slate-200 text-slate-700"
                }`}>
                  {stats[role] || 0}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* --- TABLEAU DES UTILISATEURS --- */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-4 px-6">Utilisateur</th>
                  <th className="py-4 px-6">Contact</th>
                  <th className="py-4 px-6">Rôle affecté</th>
                  <th className="py-4 px-6">Statut</th>
                  <th className="py-4 px-6">Enregistré le</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400 bg-slate-50/50 font-medium">
                      Chargement des données...
                    </td>
                  </tr>
                ) : currentItems.length > 0 ? (
                  currentItems.map((user) => (
                    <tr key={user.id} className="hover:bg-indigo-50/20 transition-colors duration-150">
                      <td className="py-4 px-6 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-600 font-bold flex items-center justify-center border border-indigo-200 shadow-sm">
                          {user.name ? user.name.split(" ").map(n => n[0]).join("") : "?"}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900">{user.name}</div>
                          <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                            <Mail size={12} /> {user.email}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-slate-600">
                        <span className="flex items-center gap-1.5 font-medium text-slate-700">
                          <Phone size={14} className="text-indigo-400" />
                          {user.phone}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border ${getRoleBadgeColor(user.role)}`}>
                          <Shield size={12} />
                          {user.role}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                          user.status === "Actif" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-amber-50 text-amber-700 border border-amber-100"
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${user.status === "Actif" ? "bg-emerald-500" : "bg-amber-500"}`} />
                          {user.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-slate-500 font-medium">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={14} className="text-slate-400" />
                          {user.date}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button onClick={() => handleOpenEdit(user)} className="p-2 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors" title="Modifier">
                            <Edit2 size={15} />
                          </button>
                          <button onClick={() => handleDeleteUser(user.id)} className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors" title="Supprimer">
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400 bg-slate-50/50 font-medium">
                      Aucun utilisateur trouvé pour cette sélection.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* --- BARRE DE PAGINATION --- */}
          {filteredUsers.length > 0 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/50">
              <div className="text-sm text-slate-500">
                Affichage de <span className="font-semibold text-slate-800">{indexOfFirstItem + 1}</span> à{" "}
                <span className="font-semibold text-slate-800">{Math.min(indexOfLastItem, filteredUsers.length)}</span> sur{" "}
                <span className="font-semibold text-slate-800">{filteredUsers.length}</span> utilisateurs
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="inline-flex items-center justify-center p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors shadow-sm"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="text-sm font-medium text-slate-700 px-2">
                  Page {currentPage} sur {totalPages || 1}
                </div>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages || totalPages === 0}
                  className="inline-flex items-center justify-center p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50 transition-colors shadow-sm"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* --- MODAL DE CRÉATION --- */}
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={() => setIsOpen(false)} />
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 max-w-md w-full overflow-hidden transform transition-all z-10">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-orange-500">
                <h3 className="text-lg font-bold text-white">Ajouter un utilisateur</h3>
                <button onClick={() => setIsOpen(false)} className="p-1 text-slate-200 hover:text-white rounded-lg transition-colors">
                  <X size={18} />
                </button>
              </div>
              
              <form onSubmit={handleCreateSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Nom complet</label>
                  <input 
                    type="text" 
                    placeholder="Ex: Koffi Konan" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Adresse Email</label>
                  <input 
                    type="email" 
                    placeholder="Ex: k.konan@example.com" 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Numéro de Contact</label>
                  <input 
                    type="text" 
                    placeholder="Ex: +225 07 00 00 00 00" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Rôle</label>
                  <select 
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value as RoleType })}
                    className="w-full px-3 py-2 border border-slate-200 bg-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {ROLES.map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Mot de passe</label>
                  <input 
                    type="password" 
                    placeholder="*******" 
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                    required 
                  />
                </div>
                
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
                  <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 text-sm font-medium rounded-lg transition-colors">
                    Annuler
                  </button>
                  <button type="submit" className="px-4 py-2 bg-orange-500 hover:bg-indigo-700 text-white font-bold text-sm rounded-lg shadow-sm transition-colors">
                    Enregistrer
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* --- MODAL DE MODIFICATION --- */}
        {isEditOpen && currentUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={() => setIsEditOpen(false)} />
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 max-w-md w-full overflow-hidden transform transition-all z-10">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-orange-500">
                <h3 className="text-lg font-bold text-white">Modifier l'utilisateur</h3>
                <button onClick={() => setIsEditOpen(false)} className="p-1 text-white/80 hover:text-white rounded-lg transition-colors">
                  <X size={18} />
                </button>
              </div>
              
              <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Nom complet</label>
                  <input 
                    type="text" 
                    value={currentUser.name}
                    onChange={(e) => setCurrentUser({ ...currentUser, name: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Adresse Email</label>
                  <input 
                    type="email" 
                    value={currentUser.email}
                    onChange={(e) => setCurrentUser({ ...currentUser, email: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Numéro de Contact</label>
                  <input 
                    type="text" 
                    value={currentUser.phone}
                    onChange={(e) => setCurrentUser({ ...currentUser, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Rôle</label>
                  <select 
                    value={currentUser.role}
                    onChange={(e) => setCurrentUser({ ...currentUser, role: e.target.value as RoleType })}
                    className="w-full px-3 py-2 border border-slate-200 bg-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {ROLES.map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Statut</label>
                  <select 
                    value={currentUser.status}
                    onChange={(e) => setCurrentUser({ ...currentUser, status: e.target.value as "Actif" | "Inactif" })}
                    className="w-full px-3 py-2 border border-slate-200 bg-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="Actif">Actif</option>
                    <option value="Inactif">Inactif</option>
                  </select>
                </div>
                
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
                  <button type="button" onClick={() => setIsEditOpen(false)} className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 text-sm font-medium rounded-lg transition-colors">
                    Annuler
                  </button>
                  <button type="submit" className="px-4 py-2 bg-orange-500 hover:bg-indigo-700 text-white font-bold text-sm rounded-lg shadow-sm transition-colors">
                    Mettre à jour
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}