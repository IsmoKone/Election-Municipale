// import '@/app/globals.css';
// import Header from './components/header';

// export const metadata = {
//   title: 'CEI - Suivi des Candidatures',
//   description: "Plateforme officielle d'enregistrement des candidatures",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="fr">
//       <body className="bg-slate-100 text-slate-900 font-sans min-h-screen flex flex-col antialiased">
        
//         {/* HEADER PERMANENT (Fermeture avec "/>") */}
//         <Header/>
        
//         {/* CONTENU DE LA PAGE */}
//         <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
//           {children}
//         </main>
        
//       </body>
//     </html>
//   );
// }

// import Header from './components/header'; // Importation relative directe
import '@/app/globals.css';

export const metadata = {
  title: 'CEI - Suivi des Candidatures',
  description: "Plateforme officielle d'enregistrement des candidatures",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-slate-100 text-slate-900 font-sans min-h-screen flex flex-col antialiased">
        
        {/* HEADER PERMANENT */}
        {/* <Header /> */}
        
        {/* CONTENU DE LA PAGE */}
        <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          {children}
        </main>
        
      </body>
    </html>
  );
}