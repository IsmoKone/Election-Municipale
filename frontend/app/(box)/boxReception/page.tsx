"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useEffect } from "react";
import { useRouter } from "next/navigation"; // Ajouté pour la redirection
import {
  Printer,
  ChevronLeft,
  ChevronRight,
  FileText,
  Upload,
  Plus,
  Search,
  Pencil,
  X,
} from "lucide-react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import ExcelJS from "exceljs";

export default function ReceptionCandidaturesPage() {
  const router = useRouter(); // Initialisation du routeur Next.js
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


  interface Dossier {
    id_dossier: number;

    numero: string;
    region: string;
    circonscription: string;
    parti: string;

    intitule: string;

    deposant: string;
    contactDeposant: string;

    conseillers: number;

    dateDepot: string;
    heureDepot: string;
    dateHeureDepot: string;
    nombreConseillersDeclare : number;

    sigle?: string;
    statut?: string;
    urlSymbol?: string;
  }
  const [dossiers, setDossiers] = useState<Dossier[]>([]);
  // const initialDossiers = [
  //   {
  //     numero: "0001",
  //     region: "Abidjan",
  //     circonscription: "Yopougon",
  //     parti: "RHDP",
  //     intitule: "Liste Municipale RHDP",
  //     deposant: "KONE Issa",
  //     contactDeposant: "+225 07 01 02 03 04",
  //     conseillers: 65,
  //     dateHeureDepot: "2026-07-01T09:30",
  //   },
  //   {
  //     numero: "0002",
  //     region: "Bouaké",
  //     circonscription: "Bouaké 1",
  //     parti: "PDCI",
  //     intitule: "Liste PDCI",
  //     deposant: "Kouassi Jean",
  //     contactDeposant: "+225 05 44 55 66 77",
  //     conseillers: 45,
  //     dateHeureDepot: "2026-07-02T14:15",
  //   },
  //   {
  //     numero: "0003",
  //     region: "Korhogo",
  //     circonscription: "Korhogo",
  //     parti: "PPA-CI",
  //     intitule: "Liste Korhogo",
  //     deposant: "Traoré Moussa",
  //     contactDeposant: "+225 01 88 99 00 11",
  //     conseillers: 38,
  //     dateHeureDepot: "2026-07-03T11:00",
  //   },
  //   {
  //     numero: "0004",
  //     region: "San Pedro",
  //     circonscription: "San Pedro",
  //     parti: "Indépendant",
  //     intitule: "Liste Espoir",
  //     deposant: "Yao Patrick",
  //     contactDeposant: "+225 07 77 66 55 44",
  //     conseillers: 55,
  //     dateHeureDepot: "2026-07-05T16:45",
  //   },
  // ];


  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingDossier, setEditingDossier] = useState<any>(null);

  const itemsPerPage = 5;
  const agentName = "Konan Olivier";

  useEffect(() => {

    const chargerDossiers = async () => {

      try {

        const response = await fetch(
          "http://localhost:4000/dossiers"
        );


        if (!response.ok) {
          throw new Error("Erreur récupération dossiers");
        }

        const result = await response.json();


        const data = result.data ?? result;


        const formatted = data.map((d: any) => ({
          // ID du dossier pour le PUT
          id_dossier: d.id_dossier,


          // IDs nécessaires pour la modification
          id_region: d.id_region,

          id_circon: d.id_circon,

          id_parti: d.id_parti,


          // Informations affichées dans le tableau
          numero: d.num_dossier,


          region:
            d.region?.lib_reg || "-",


          circonscription:
            d.circonscription?.lib_circon || "-",


          parti:
            d.partiPolitique?.libParti || "-",


          intitule:
            d.intituleDoss,
            nombreConseillersDeclare : d.nombreConseillersDeclare,


          deposant:
            d.nomDuDeposant,


          contactDeposant:
            d.contactDeposant,


          conseillers:
            d.nombreConseillers || 0,


          dateHeureDepot:
            `${d.dateDepot}T${d.heureDepot}`


        }));


        setDossiers(formatted);


      } catch (error) {

        console.error(
          "Erreur chargement dossiers:",
          error
        );

      }

    };


    chargerDossiers();


  }, []);

  const handleExportExcel = async () => {

    try {

      const res = await fetch("http://localhost:4000/dossiers");

      const result = await res.json();

      const dossiersAPI = result.data ?? result;


      const workbook = new ExcelJS.Workbook();

      workbook.creator = "Commission Electorale Independante";

      workbook.created = new Date();

      const sheet = workbook.addWorksheet("Liste des dossiers");



      //---------------------------------
      // LOGO
      //---------------------------------

      const logo = await fetch("/logo cei.png");

      const logoBuffer = await logo.arrayBuffer();

      const logoId = workbook.addImage({

        buffer: logoBuffer,

        extension: "png",

      });

      sheet.addImage(logoId, {

        tl: { col: 0, row: 0 },

        ext: {

          width: 90,

          height: 90,

        },

      });



      //---------------------------------
      // TITRE
      //---------------------------------

      sheet.mergeCells("C2:J2");

      sheet.getCell("C2").value =
        "COMMISSION ELECTORALE INDEPENDANTE";

      sheet.getCell("C2").font = {

        bold: true,

        size: 18,

        color: {

          argb: "FF7F00",

        },

      };

      sheet.getCell("C2").alignment = {

        horizontal: "center",

      };



      sheet.mergeCells("C3:J3");

      sheet.getCell("C3").value =
        "Liste des dossiers de candidature";

      sheet.getCell("C3").font = {

        bold: true,

        size: 14,

      };

      sheet.getCell("C3").alignment = {

        horizontal: "center",

      };



      sheet.mergeCells("C4:J4");

      sheet.getCell("C4").value =
        "Export du " + new Date().toLocaleString("fr-FR");



      //---------------------------------
      // EN-TETES
      //---------------------------------

      const headers = [

        "N°",

        "Numéro dossier",

        "Région",

        "Circonscription",

        "Parti/Groupement",

        "Intitulé",

        "Déposant",

        "Téléphone",

        "Conseillers",

        "Date",

        "Heure",

        "Statut",

      ];


      const rowHeader = sheet.addRow(headers);
      // const rowHeader = sheet.addRow([]);

      // headers.forEach((h) => rowHeader.addCell().value = h);



      rowHeader.height = 28;



      rowHeader.eachCell((cell) => {

        cell.font = {

          bold: true,

          color: {

            argb: "FFFFFF",

          },

        };



        cell.fill = {

          type: "pattern",

          pattern: "solid",

          fgColor: {

            argb: "E2872B",

          },

        };



        cell.border = {

          top: {

            style: "thin",

          },

          left: {

            style: "thin",

          },

          bottom: {

            style: "thin",

          },

          right: {

            style: "thin",

          },

        };



        cell.alignment = {

          vertical: "middle",

          horizontal: "center",

        };

      });



      //---------------------------------
      // DONNEES
      //---------------------------------

      dossiersAPI.forEach((d: any, index: number) => {


        const row = sheet.addRow([

          index + 1,

          d.num_dossier,

          d.region?.lib_reg,

          d.circonscription?.lib_circon,

          d.partiPolitique?.libParti,
         d. nombreConseillersDeclare ,

          d.intituleDoss,

          d.nomDuDeposant,

          d.contactDeposant,

          d.nombreConseillers,

          d.dateDepot,

          d.heureDepot,

          d.statut,

        ]);



        row.eachCell((cell) => {

          cell.border = {

            top: {

              style: "thin",

            },

            left: {

              style: "thin",

            },

            bottom: {

              style: "thin",

            },

            right: {

              style: "thin",

            },

          };



          cell.alignment = {

            vertical: "middle",

            horizontal: "center",

          };

        });

      });



      //---------------------------------
      // AJUSTER AUTOMATIQUEMENT
      //---------------------------------

      sheet.columns.forEach((column) => {

        let max = 15;

        column.eachCell?.((cell) => {

          const len = cell.value
            ? cell.value.toString().length
            : 10;

          if (len > max) max = len;

        });

        column.width = max + 3;

      });



      //---------------------------------
      // GEL DE LA LIGNE
      //---------------------------------

      sheet.views = [

        {

          state: "frozen",

          ySplit: 6,

        },

      ];



      //---------------------------------
      // FILTRES
      //---------------------------------

      sheet.autoFilter = {

        from: "A6",

        to: "L6",

      };



      //---------------------------------
      // EXPORT
      //---------------------------------

      const buffer = await workbook.xlsx.writeBuffer();

      const blob = new Blob(

        [buffer],

        {

          type:

            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",

        }

      );



      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");

      a.href = url;

      a.download = "Liste_Dossiers_CEI.xlsx";

      a.click();

      window.URL.revokeObjectURL(url);

    } catch (e) {

      console.error(e);

    }

  };

  const handlePrintAll = () => {
    window.print();
  };

  // const handlePrintRow = (dossier: any) => {
  //   const { date, time } = formatTableDate(dossier.dateHeureDepot);
  //   const printWindow = window.open("", "_blank");
  //   if (!printWindow) return;

  //   printWindow.document.write(`
  //     <html>
  //       <head>
  //         <title>Fiche de Récépissé - Dossier ${dossier.numero}</title>
  //         <style>
  //           body { font-family: sans-serif; color: #333; padding: 40px; line-height: 1.6; }
  //           .header { display: flex; align-items: center; border-b: 2px solid #E27D24; padding-bottom: 20px; margin-bottom: 30px; }
  //           .logo { margin-right: 20px; }
  //           .title-cei { font-size: 14px; text-transform: uppercase; color: #666; font-weight: bold; margin: 0; }
  //           .title-election { font-size: 20px; font-weight: bold; color: #111; margin: 5px 0 0 0; }
  //           .fiche-title { text-align: center; font-size: 22px; font-weight: bold; margin: 40px 0; text-transform: uppercase; letter-spacing: 1px; }
  //           .grid { display: grid; grid-cols: 1fr; gap: 15px; margin-bottom: 40px; }
  //           .item { border-bottom: 1px dashed #ccc; padding: 10px 0; display: flex; justify-content: space-between; }
  //           .label { font-weight: bold; color: #555; }
  //           .value { font-weight: 600; }
  //           .footer { margin-top: 60px; display: flex; justify-content: space-between; font-size: 12px; color: #666; }
  //           .signature { border-top: 1px solid #333; width: 200px; text-align: center; padding-top: 5px; margin-top: 5px; font-weight: bold; }
  //         </style>
  //       </head>
  //       <body>
  //         <div class="header">
  //           <div class="logo"><img src="/logo cei.png" alt="CEI" width="80" height="80"></div>
  //           <div>
  //             <p class="title-cei">Commission Électorale Indépendante</p>
  //             <p class="title-election">Élection Municipale</p>
  //           </div>
  //         </div>

  //         <div class="fiche-title">Récépissé de Dépôt de Candidature</div>

  //         <div class="grid">
  //           <div class="item"><span class="label">Numéro de Dossier :</span><span class="value">${dossier.numero}</span></div>
  //           <div class="item"><span class="label">Région :</span><span class="value">${dossier.region}</span></div>
  //           <div class="item"><span class="label">Circonscription :</span><span class="value">${dossier.circonscription}</span></div>
  //           <div class="item"><span class="label">Groupement / Parti :</span><span class="value">${dossier.parti}</span></div>
  //           <div class="item"><span class="label">Intitulé de la Liste :</span><span class="value">${dossier.intitule}</span></div>
  //           <div class="item"><span class="label">Nombre de Conseillers :</span><span class="value">${dossier.conseillers}</span></div>
  //           <div class="item"><span class="label">Nom du Déposant :</span><span class="value">${dossier.deposant}</span></div>
  //           <div class="item"><span class="label">Contact du Déposant :</span><span class="value">${dossier.contactDeposant || "-"}</span></div>
  //           <div class="item"><span class="label">Date & Heure de Dépôt :</span><span class="value">${date} à ${time}</span></div>
  //         </div>

  //         <div class="footer">
  //           <div>
  //             <p>Fait à Abidjan, le ${new Date().toLocaleDateString("fr-FR")}</p>
  //             <p>Agent de réception: <strong>${agentName}</strong></p>
  //           </div>
  //           <div>
  //             <p>&nbsp;</p>
  //             <div class="signature">Signature de l'Agent</div>
  //           </div>
  //         </div>
  //         <script>window.print(); window.close();</script>
  //       </body>
  //     </html>
  //   `);
  //   printWindow.document.close();
  // };

  const handlePrintRow = async (dossier: any) => {

    try {


      // Récupération des informations complètes depuis NestJS
      const response = await fetch(
        `http://localhost:4000/dossiers/${dossier.id_dossier}`
      );


      if (!response.ok) {

        throw new Error(
          "Impossible de récupérer le dossier"
        );

      }


      const data = await response.json();



      const printWindow = window.open(
        "",
        "_blank"
      );


      if (!printWindow) return;



      const dateDepot =
        new Date(data.dateDepot)
          .toLocaleDateString(
            "fr-FR"
          );


      const heureDepot =
        data.heureDepot || "-";



      printWindow.document.write(`

<html>

<head>

<title>
Récépissé dossier ${data.num_dossier}
</title>


<style>

body{
font-family:Arial, sans-serif;
padding:40px;
color:#333;
}


.header{

display:flex;
align-items:center;
border-bottom:2px solid #E27D24;
padding-bottom:15px;

}


.logo{

width:80px;
margin-right:20px;

}


.title{

font-size:18px;
font-weight:bold;

}


.subtitle{

font-size:14px;
color:#666;

}



h1{

text-align:center;
margin:40px 0;
font-size:22px;

}



.info{

margin-top:20px;

}


.row{

display:flex;
justify-content:space-between;
padding:10px;
border-bottom:1px dashed #ccc;

}


.label{

font-weight:bold;

}


.footer{

margin-top:60px;
display:flex;
justify-content:space-between;

}


.signature{

margin-top:50px;
border-top:1px solid #333;
width:200px;
text-align:center;

}


</style>


</head>



<body>



<div class="header">

<img class="logo" src="/logo cei.png">


<div>

<div class="title">
Commission Électorale Indépendante
</div>

<div class="subtitle">
Élection Municipale
</div>


</div>

</div>



<h1>
RÉCÉPISSÉ DE DÉPÔT DE CANDIDATURE
</h1>



<div class="info">


<div class="row">

<span class="label">
Numéro dossier
</span>

<span>
${data.num_dossier}
</span>

</div>



<div class="row">

<span class="label">
Région
</span>

<span>
${data.region?.lib_reg || "-"}
</span>

</div>




<div class="row">

<span class="label">
Circonscription
</span>

<span>
${data.circonscription?.lib_circon || "-"}
</span>

</div>




<div class="row">

<span class="label">
Parti / Groupement
</span>

<span>
${data.partiPolitique?.libParti || "-"}
</span>

</div>




<div class="row">

<span class="label">
Intitulé liste
</span>

<span>
${data.intituleDoss}
</span>

</div>




<div class="row">

<span class="label">
Nombre de conseillers
</span>

<span>
${data.nombreConseillersDeclare}
</span>

</div>




<div class="row">

<span class="label">
Déposant
</span>

<span>
${data.nomDuDeposant}
</span>

</div>




<div class="row">

<span class="label">
Contact
</span>

<span>
${data.contactDeposant || "-"}
</span>

</div>



<div class="row">

<span class="label">
Date dépôt
</span>

<span>
${dateDepot} à ${heureDepot}
</span>

</div>



</div>




<div class="footer">


<div>

Fait à Abidjan le 
${new Date().toLocaleDateString("fr-FR")}

<br/>

Agent réception :
<strong>
${agentName}
</strong>


</div>



<div>

<div class="signature">

Signature Agent

</div>

</div>


</div>



<script>

window.print();

window.close();

</script>



</body>

</html>


`);



      printWindow.document.close();



    } catch (error) {


      console.error(
        "Erreur impression:",
        error
      );


      alert(
        "Impossible d'imprimer le récépissé"
      );


    }

  };
  const handleEditRow = (dossier: any) => {
    setEditingDossier({ ...dossier });
    setIsEditModalOpen(true);
  };

  const handleUpdateDossier = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();


    try {

      const response = await fetch(
        `http://localhost:4000/dossiers/${editingDossier.id_dossier}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },


          body: JSON.stringify({

            num_dossier:
              editingDossier.numero,


            intituleDoss:
              editingDossier.intitule,


            nomDuDeposant:
              editingDossier.deposant,


            contactDeposant:
              editingDossier.contactDeposant,


            dateDepot:
              editingDossier.dateHeureDepot,


            id_region:
              editingDossier.id_region,


            id_circon:
              editingDossier.id_circon,
              nombreConseillersDeclare : editingDossier.nombreConseillersDeclare,


            id_parti:
              editingDossier.id_parti,


          }),

        }
      );


      if (!response.ok) {

        throw new Error(
          "Erreur modification dossier"
        );

      }



      const dossierModifie =
        await response.json();



      // Mise à jour de l'affichage
      setDossiers((ancien) =>


        ancien.map((item) =>

          item.id_dossier === dossierModifie.id_dossier

            ? {

              ...item,

              numero:
                dossierModifie.num_dossier,


              intitule:
                dossierModifie.intituleDoss,

              nombreConseillersDeclare :
                dossierModifie.nombreConseillersDeclare,

              deposant:
                dossierModifie.nomDuDeposant,


              contactDeposant:
                dossierModifie.contactDeposant,


            }

            : item

        )


      );



      setIsEditModalOpen(false);

      setEditingDossier(null);



      alert(
        "Dossier modifié avec succès"
      );



    } catch (error) {


      console.error(error);


      alert(
        "Erreur lors de la modification"
      );


    }

  };
  const filteredData = useMemo(
    () =>
      dossiers.filter((item) =>
        Object.values(item)
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [search, dossiers]
  );

  const totalPages = Math.max(1, Math.ceil(filteredData.length / itemsPerPage));
  const start = (page - 1) * itemsPerPage;
  const currentData = filteredData.slice(start, start + itemsPerPage);

  const formatTableDate = (dateTimeStr: string) => {
    if (!dateTimeStr) return { date: "-", time: "" };
    const dateObj = new Date(dateTimeStr);
    if (isNaN(dateObj.getTime())) return { date: dateTimeStr, time: "" };

    const date = dateObj.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
    const time = dateObj.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    return { date, time };
  };

  return (
    <div className="min-h-screen bg-slate-50 relative">

      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #section-impression-liste, #section-impression-liste * {
            visibility: visible;
          }
          #section-impression-liste {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* HEADER */}
      <header className="no-print bg-white border-b border-gray-200 shadow-sm px-6 py-4 flex items-center justify-between z-10">
        <div className="flex items-center space-x-4">
          <Image
            src="/logo cei.png"
            alt="Logo CEI - Commission Électorale Indépendante"
            width={80}
            height={80}
            priority
          />
          <div className="hidden md:block">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Commission Électorale Indépendante</p>
            <p className="text-sm font-extrabold text-gray-800 tracking-tight">Election des Municipales</p>
          </div>
        </div>

        <div className="hidden lg:block bg-orange-50 border border-orange-200 px-4 py-2 rounded-full">
          <span className="text-sm font-semibold text-[#E27D24] flex items-center gap-2">
            <span className="h-2 w-2 text-2xl rounded-full bg-[#E27D24] animate-pulse"></span>
            Création de Dossier • Élections Municipales
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <p className="text-sm font-bold text-gray-800">{agentName}</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-[#E27D24] text-white flex items-center justify-center font-bold shadow-md">
              {agentName.split(' ').map(n => n[0]).join('')}
            </div>
          </div>
          <div className="h-8 w-px bg-gray-200"></div>
          <button
            type="button"
            onClick={handleLogout}
            className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-150"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </header>

      {/* CONTENU DE LA PAGE */}
      <main className="pt-24 p-4 md:p-8 max-w-[1600px] mx-auto space-y-6">
        {/* STATS */}
        <div className="no-print grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total dossiers reçus</p>
              <h2 className="text-3xl font-bold text-gray-900 mt-1">{dossiers.length}</h2>
            </div>
            <div className="p-3 bg-orange-50 text-[#E27D24] rounded-xl">
              <FileText size={32} />
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Dossiers enregistrés aujourd'hui</p>
              <h2 className="text-3xl font-bold text-green-600 mt-1">{dossiers.length}</h2>
            </div>
            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
              <FileText size={32} />
            </div>
          </div>
        </div>

        {/* BARRE ACTIONS */}
        <div className="no-print bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
            <div className="relative w-full lg:w-96 flex items-center">
              <Search size={18} className="absolute left-4 text-gray-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Rechercher un dossier..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-[#E27D24] bg-gray-50/50 focus:bg-white text-gray-800 transition-all"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="../../creation" className="inline-flex">
                <button className="bg-[#E2872B] hover:bg-orange-700 text-white px-5 py-3 rounded-xl flex items-center gap-2 transition w-full justify-center font-bold">
                  <Plus size={18} />
                  Créer
                </button>
              </Link>
              <button
                onClick={handleExportExcel}
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl flex items-center gap-2 font-bold transition"
              >
                <Upload size={18} />
                Export Excel
              </button>
              <button
                onClick={handlePrintAll}
                className="bg-slate-800 hover:bg-slate-900 text-white px-5 py-3 rounded-xl flex items-center gap-2 font-bold transition"
              >
                <Printer size={18} />
                Imprimer la liste
              </button>
            </div>
          </div>
        </div>

        {/* CONTENEUR DE LA LISTE IMPRIMABLE */}
        <div id="section-impression-liste" className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="hidden max-md:hidden print:flex items-center space-x-4 border-b-2 border-[#E27D24] pb-4 m-6">
            <img src="/logo cei.png" alt="Logo CEI" width={80} height={80} />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Commission Électorale Indépendante</p>
              <p className="text-xl font-extrabold text-gray-900 tracking-tight">Élection Municipale</p>
            </div>
          </div>

          <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50 no-print">
            <h2 className="text-gray-800 font-bold text-base uppercase tracking-wider">Liste des candidatures</h2>
            <span className="text-xs bg-slate-200 text-slate-700 font-bold px-2.5 py-1 rounded-full">
              {filteredData.length} élément(s)
            </span>
          </div>

          <div className="overflow-x-auto p-4 print:p-2">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-600 border-b border-gray-200 print:bg-slate-50">
                  <th className="p-4 text-left font-bold text-xs uppercase tracking-wider">N° Dossier</th>
                  <th className="p-4 text-left font-bold text-xs uppercase tracking-wider">Région</th>
                  <th className="p-4 text-left font-bold text-xs uppercase tracking-wider">Circonscription & Conseillers</th>
                  <th className="p-4 text-left font-bold text-xs uppercase tracking-wider">Groupement / Parti</th>
                  <th className="p-4 text-left font-bold text-xs uppercase tracking-wider">Intitulé</th>
                  <th className="p-4 text-left font-bold text-xs uppercase tracking-wider">Déposant & Contact</th>
                  <th className="p-4 text-left font-bold text-xs uppercase tracking-wider">Date & Heure dépôt</th>
                  <th className="p-4 text-center font-bold text-xs uppercase tracking-wider no-print">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {currentData.length > 0 ? (
                  currentData.map((item) => {
                    const { date, time } = formatTableDate(item.dateHeureDepot);
                    return (
                      <tr key={item.numero} className="hover:bg-slate-50/80 transition-colors break-inside-avoid">
                        <td className="p-4 font-semibold text-gray-900">{item.numero}</td>
                        <td className="p-4">{item.region}</td>
                        <td className="p-4">
                          <div className="font-medium text-gray-800">{item.circonscription}</div>
                          <div className="text-xs text-green-700 font-bold">{item.nombreConseillersDeclare } conseillers</div>
                        </td>
                        <td className="p-4">
                          <span className="inline-block bg-slate-100 text-slate-800 font-bold text-xs px-2.5 py-1 rounded-md">
                            {item.parti}
                          </span>
                        </td>
                        <td className="p-4 text-sm max-w-xs truncate">{item.intitule}</td>
                        <td className="p-4">
                          <div className="font-semibold text-gray-900 text-sm">{item.deposant}</div>
                          <div className="mt-1 inline-block bg-amber-50 text-amber-800 font-mono text-xs px-2 py-0.5 rounded border border-amber-200/60 print:bg-transparent print:border-none print:p-0">
                            {item.contactDeposant || "Non renseigné"}
                          </div>
                        </td>
                        <td className="p-4 text-sm">
                          <div className="text-gray-800 font-medium">{date}</div>
                          {time && (
                            <div className="mt-1 inline-block bg-blue-50 text-blue-700 font-bold text-[11px] px-1.5 py-0.5 rounded tracking-wide print:bg-transparent print:p-0 print:text-gray-600">
                              {time}
                            </div>
                          )}
                        </td>
                        <td className="p-4 no-print">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleEditRow(item)}
                              className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg flex items-center justify-center transition-all"
                              title="Modifier"
                            >
                              <Pencil size={16} />
                            </button>
                            <button
                              onClick={() => handlePrintRow(item)}
                              className="bg-[#E2872B] hover:bg-orange-700 text-white px-3 py-2 rounded-lg flex items-center gap-1.5 transition-all text-sm font-medium"
                              title="Imprimer"
                            >
                              <Printer size={16} />
                              <span>Imprimer</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={8} className="p-8 text-center text-sm text-gray-400 font-medium">
                      Aucun dossier ne correspond à votre recherche.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="no-print flex justify-between items-center p-4 bg-gray-50 border-t border-gray-200">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="flex items-center gap-1 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40 transition-all"
            >
              <ChevronLeft size={16} /> Précédent
            </button>
            <span className="text-sm font-medium text-gray-600">
              Page <span className="font-bold text-gray-900">{page}</span> sur <span className="font-bold text-gray-900">{totalPages}</span>
            </span>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="flex items-center gap-1 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40 transition-all"
            >
              Suivant <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </main>

      {/* MODAL DE MODIFICATION */}
      {isEditModalOpen && editingDossier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Pencil size={20} /></div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Modifier le Dossier N° {editingDossier.numero}</h3>
                  <p className="text-xs text-slate-500 font-medium">Mise à jour des informations de candidature</p>
                </div>
              </div>
              <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-200/50">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleUpdateDossier} className="p-6 overflow-y-auto space-y-4 text-sm text-slate-700">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Région</label>
                  <input type="text" required value={editingDossier.region} onChange={(e) => setEditingDossier({ ...editingDossier, region: e.target.value })} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Circonscription</label>
                  <input type="text" required value={editingDossier.circonscription} onChange={(e) => setEditingDossier({ ...editingDossier, circonscription: e.target.value })} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Groupement / Parti</label>
                  <input type="text" required value={editingDossier.parti} onChange={(e) => setEditingDossier({ ...editingDossier, parti: e.target.value })} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nombre de conseillers</label>
                  <input type="number" required value={editingDossier.conseillers} onChange={(e) => setEditingDossier({ ...editingDossier, conseillers: parseInt(e.target.value) || 0 })} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Intitulé de la Liste</label>
                <input type="text" required value={editingDossier.intitule} onChange={(e) => setEditingDossier({ ...editingDossier, intitule: e.target.value })} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nom du Déposant</label>
                  <input type="text" required value={editingDossier.deposant} onChange={(e) => setEditingDossier({ ...editingDossier, deposant: e.target.value })} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Contact du Déposant</label>
                  <input type="text" required value={editingDossier.contactDeposant || ""} onChange={(e) => setEditingDossier({ ...editingDossier, contactDeposant: e.target.value })} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 font-mono" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Date et Heure de dépôt</label>
                <input type="datetime-local" required value={editingDossier.dateHeureDepot || ""} onChange={(e) => setEditingDossier({ ...editingDossier, dateHeureDepot: e.target.value })} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 outline-none focus:border-blue-500" />
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-3 bg-white mt-2">
                <button type="button" onClick={() => setIsEditModalOpen(false)} className="px-5 py-2.5 border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 font-bold rounded-xl">
                  Annuler
                </button>
                <button type="submit" className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm">
                  Enregistrer les modifications
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}