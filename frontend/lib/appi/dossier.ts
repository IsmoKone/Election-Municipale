import axios from 'axios';

// Instance Axios pointant vers NestJS (port 4000)
const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur : Ajoute automatiquement le Token JWT à chaque requête
API.interceptors.request.use(
  (config) => {
    // Vérification qu'on est côté client (navigateur) avant d'accéder au localStorage
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('access_token'); // Nom de votre clé de token JWT
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- SERVICES DOSSIERS ---

// Récupérer tous les dossiers
export const getDossiers = async () => {
  const response = await API.get('/dossiers');
  return response.data;
};

// Créer un dossier
export const createDossier = async (dossierData: any) => {
  const response = await API.post('/dossiers', dossierData);
  return response.data;
};

// Récupérer un dossier par son ID
export const getDossierById = async (id: number) => {
  const response = await API.get(`/dossiers/${id}`);
  return response.data;
};

// --- AUTRES DÉPENDANCES POUR LA CRÉATION ---

export const getRegions = async () => {
  const response = await API.get('/regions');
  console.log("Données reçues de l'API :", response.data); // Log placé avant le return
  return response.data;
};

export const getCirconscriptions = async () => {
  const response = await API.get('/circonscriptions');
  return response.data;
};

export const getPartis = async () => {
  const response = await API.get('/parti-politique'); // Ajustez selon votre route NestJS
  return response.data;
};

export default API;