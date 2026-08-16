// "use client";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Page de Connexion</h1>
      <p className="text-gray-600">Veuillez vous connecter pour accéder à l'application.</p>
    </div>
  );
}
// import { useState } from "react";
// import Image from "next/image";
// import { useRouter } from "next/navigation"; // Ajouté pour gérer les redirections

// export default function LoginPage() {
//   const router = useRouter();
//   const [email, setEmail] = useState("agent.reception@cei.ci"); // Remplacé phone par email
//   const [password, setPassword] = useState("********");
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
    
//     // Simulate API call
//     await new Promise((r) => setTimeout(r, 1500));
//     setLoading(false);
    
//     if (!email || !password) {
//       setError("Veuillez remplir tous les champs.");
//       return;
//     }

//     // Système de routage automatique selon l'adresse email de l'agent
//     const lowerEmail = email.toLowerCase();
    
//     if (lowerEmail.includes("reception")) {
//       router.push("/dashboard/boxreception");
//     } else if (lowerEmail.includes("saisie")) {
//       router.push("/dashboard/saisie");
//     } else if (lowerEmail.includes("numerisation") || lowerEmail.includes("numérisation")) {
//       router.push("/dashboard/numerisation");
//     } else if (lowerEmail.includes("verification") || lowerEmail.includes("vérification")) {
//       router.push("/dashboard/verification");
//     } else if (lowerEmail.includes("analyse")) {
//       router.push("/dashboard/analyse");
//     } else if (lowerEmail.includes("admin")) {
//       router.push("/dashboard/admin");
//     } else {
//       // Redirection par défaut ou message si aucun rôle n'est détecté explicitement
//       setError("Identifiants ou rôle non reconnus.");
//     }
//   };

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&display=swap');

//         *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

//         body {
//           font-family: 'Sora', sans-serif;
//           min-height: 100vh;
//           background: #d0d8e8;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           padding: 24px;
//         }

//         .card {
//           background: #fff;
//           border-radius: 28px;
//           padding: 40px 36px 32px;
//           width: 100%;
//           max-width: 400px;
//           box-shadow: 0 20px 60px rgba(0,0,0,0.12), 0 4px 16px rgba(0,0,0,0.06);
//           animation: fadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
//         }

//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(28px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }

//         /* ── Logo ── */
//         .logo-wrap {
//           display: flex;
//           justify-content: center;
//           margin-bottom: 24px;
//         }

//         /* ── Heading ── */
//         .heading {
//           text-align: center;
//           margin-bottom: 6px;
//         }
//         .heading h1 {
//           font-size: 1.45rem;
//           font-weight: 800;
//           color: #1a2540;
//           line-height: 1.25;
//           letter-spacing: -0.02em;
//         }
//         .subheading {
//           text-align: center;
//           font-size: 0.85rem;
//           color: #7a8aa0;
//           font-weight: 400;
//           margin-bottom: 28px;
//         }

//         /* ── Form ── */
//         .field { margin-bottom: 18px; }
//         .field label {
//           display: block;
//           font-size: 0.82rem;
//           font-weight: 600;
//           color: #1a2540;
//           margin-bottom: 7px;
//         }
//         .input-wrap {
//           position: relative;
//           display: flex;
//           align-items: center;
//         }
//         .input-wrap .icon {
//           position: absolute;
//           left: 14px;
//           color: #9aaab8;
//           display: flex;
//           pointer-events: none;
//         }
//         .input-wrap input {
//           width: 100%;
//           padding: 13px 14px 13px 42px;
//           border: 1.5px solid #e2e8f0;
//           border-radius: 12px;
//           font-family: 'Sora', sans-serif;
//           font-size: 0.9rem;
//           color: #1a2540;
//           background: #f8fafc;
//           outline: none;
//           transition: border-color 0.2s, box-shadow 0.2s;
//         }
//         .input-wrap input:focus {
//           border-color: #2563eb;
//           box-shadow: 0 0 0 3px rgba(37,99,235,0.12);
//           background: #fff;
//         }
//         .toggle-btn {
//           position: absolute;
//           right: 14px;
//           background: none;
//           border: none;
//           cursor: pointer;
//           color: #9aaab8;
//           display: flex;
//           padding: 2px;
//         }
//         .toggle-btn:hover { color: #2563eb; }

//         /* Error */
//         .error-msg {
//           font-size: 0.78rem;
//           color: #e53e3e;
//           margin-bottom: 14px;
//           text-align: center;
//           animation: shake 0.3s ease;
//         }
//         @keyframes shake {
//           0%,100% { transform: translateX(0); }
//           25%      { transform: translateX(-5px); }
//           75%      { transform: translateX(5px); }
//         }

//         /* Button */
//         .btn-submit {
//           width: 100%;
//           padding: 14px;
//           background: #E38428;
//           color: #fff;
//           border: none;
//           border-radius: 12px;
//           font-family: 'Sora', sans-serif;
//           font-size: 0.95rem;
//           font-weight: 700;
//           cursor: pointer;
//           letter-spacing: 0.01em;
//           transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
//           box-shadow: 0 4px 18px rgba(37,99,235,0.35);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//           margin-bottom: 24px;
//         }
//         .btn-submit:hover:not(:disabled) {
//           box-shadow: 0 6px 24px rgba(37,99,235,0.45);
//           transform: translateY(-1px);
//         }
//         .btn-submit:active:not(:disabled) { transform: translateY(0); }
//         .btn-submit:disabled { opacity: 0.75; cursor: not-allowed; }

//         /* Spinner */
//         .spinner {
//           width: 18px; height: 18px;
//           border: 2.5px solid rgba(255,255,255,0.4);
//           border-top-color: #fff;
//           border-radius: 50%;
//           animation: spin 0.7s linear infinite;
//         }
//         @keyframes spin { to { transform: rotate(360deg); } }

//         /* Footer */
//         .footer {
//           text-align: center;
//           font-size: 0.75rem;
//           color: #b0bec5;
//         }
//       `}</style>

//       <div className="card">
//         {/* CEI Logo */}
//         <div className="logo-wrap">
//           <Image
//             src="/logo-cei.png"
//             alt="Logo CEI - Commission Électorale Indépendante"
//             width={110}
//             height={110}
//             priority
//             style={{ objectFit: "contain", filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.15))" }}
//           />
//         </div>

//         <div className="heading">
//           <h1>Gestion des Élections<br />Municipales</h1>
//         </div>
//         <p className="subheading">Connectez-vous à votre compte</p>

//         <form onSubmit={handleSubmit} noValidate>
//           {/* Email */}
//           <div className="field">
//             <label htmlFor="email">Adresse Email</label>
//             <div className="input-wrap">
//               <span className="icon">
//                 {/* Icône enveloppe/mail mise à jour */}
//                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                   <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
//                   <polyline points="22,6 12,13 2,6"/>
//                 </svg>
//               </span>
//               <input
//                 id="email"
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="agent@cei.ci"
//                 autoComplete="email"
//               />
//             </div>
//           </div>

//           {/* Password */}
//           <div className="field">
//             <label htmlFor="password">Mot de passe</label>
//             <div className="input-wrap">
//               <span className="icon">
//                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                   <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
//                   <path d="M7 11V7a5 5 0 0110 0v4"/>
//                 </svg>
//               </span>
//               <input
//                 id="password"
//                 type={showPassword ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="••••••••"
//                 autoComplete="current-password"
//               />
//               <button
//                 type="button"
//                 className="toggle-btn"
//                 onClick={() => setShowPassword(!showPassword)}
//                 aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
//               >
//                 {showPassword ? (
//                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                     <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
//                     <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
//                     <line x1="1" y1="1" x2="23" y2="23"/>
//                   </svg>
//                 ) : (
//                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                     <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
//                     <circle cx="12" cy="12" r="3"/>
//                   </svg>
//                 )}
//               </button>
//             </div>
//           </div>

//           {error && <p className="error-msg">{error}</p>}

//           <button type="submit" className="btn-submit" disabled={loading}>
//             {loading ? (
//               <><span className="spinner" /> Connexion en cours…</>
//             ) : (
//               "Se connecter"
//             )}
//           </button>
//         </form>

//         <p className="footer">© 2026 - Commission Électorale</p>
//       </div>
//     </>
//   );
// }