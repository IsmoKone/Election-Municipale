'use client';

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";


export default function ConfirmationPage() {

    const searchParams = useSearchParams();
    const router = useRouter();

    const dossierId = searchParams.get("dossierId");


    const [conseillers, setConseillers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [validation, setValidation] = useState(false);



    // ================================
    // CHARGER LES CONSEILLERS DU DOSSIER
    // ================================
    const [dossier, setDossier] = useState<any>(null);

    useEffect(() => {

        const chargerDossier = async () => {

            if (!dossierId) return;

            try {

                const response = await fetch(
                    `http://localhost:4000/dossiers/${dossierId}`
                );
                fetch(
                    `http://localhost:4000/conseillers/dossier/${dossierId}`
                )
                const data = await response.json();

                console.log("Dossier :", data);

                setDossier(data);

            } catch (error) {

                console.error(
                    "Erreur chargement dossier",
                    error
                );

            }

        };


        chargerDossier();

    }, [dossierId]);


    // useEffect(()=>{

    // const chargerDossier = async()=>{

    //  const response = await fetch(
    //   `http://localhost:4000/dossiers/${dossierId}`
    //  );

    //  const data = await response.json();

    //  setDossier(data);

    // }

    // if(dossierId){
    //  chargerDossier();
    // }

    // },[dossierId]);


    // ================================
    // VALIDATION ET ENREGISTREMENT
    // ================================
    const validerDossier = async () => {


        try {


            setValidation(true);



            for (const conseiller of conseillers) {



                const response = await fetch(

                    "http://localhost:4000/conseillers",

                    {

                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },


                        body: JSON.stringify({

                            ...conseiller,

                            id_dossier: Number(dossierId)

                        })

                    }

                );



                if (!response.ok) {


                    const erreur = await response.json();

                    console.log(
                        "Erreur API :",
                        erreur
                    );


                    throw new Error(
                        "Erreur enregistrement conseiller"
                    );


                }



            }



            alert(
                "Tous les conseillers ont été enregistrés avec succès"
            );



            // REDIRECTION ETAPE 2

            router.push(
                `/etape2?id_dossier=${dossierId}`
            );



        } catch (error) {


            console.error(
                "Erreur validation dossier :",
                error
            );


            alert(
                "Une erreur est survenue pendant l'enregistrement"
            );



        } finally {


            setValidation(false);


        }


    };


    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Chargement de l'aperçu...
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-gray-100 p-8">


            {/* =========================
        INFORMATIONS DU DOSSIER
    ========================== */}

            <div className="bg-white rounded-2xl shadow p-6 mb-8">

                <h1 className="text-2xl font-black text-orange-600 mb-6">
                    Vérification du dossier de candidature
                </h1>


                <div className="grid md:grid-cols-4 gap-5">


                    <div>
                        <p className="text-xs text-gray-400">
                            N° Dossier
                        </p>

                        <p className="font-bold">
                            {dossier?.num_dossier}
                        </p>
                    </div>


                    <div>
                        <p className="text-xs text-gray-400">
                            Région
                        </p>

                        <p className="font-bold">
                            {dossier?.region?.lib_reg}
                        </p>
                    </div>



                    <div>
                        <p className="text-xs text-gray-400">
                            Circonscription
                        </p>

                        <p className="font-bold">
                            {dossier?.circonscription?.lib_circon}
                        </p>
                    </div>



                    <div>
                        <p className="text-xs text-gray-400">
                            Parti / Groupement
                        </p>

                        <p className="font-bold">
                            {dossier?.partiPolitique?.libParti}
                        </p>
                    </div>



                    <div>
                        <p className="text-xs text-gray-400">
                            Intitulé
                        </p>

                        <p className="font-bold">
                            {dossier?.intituleDoss}
                        </p>
                    </div>



                    <div>
                        <p className="text-xs text-gray-400">
                            Déposant
                        </p>

                        <p className="font-bold">
                            {dossier?.nomDuDeposant}
                        </p>
                    </div>


                    <div>
                        <p className="text-xs text-gray-400">
                            Téléphone
                        </p>

                        <p className="font-bold">
                            {dossier?.contactDeposant}
                        </p>
                    </div>


                    <div>
                        <p className="text-xs text-gray-400">
                            Total conseillers
                        </p>

                        <p className="font-bold text-orange-600">
                            {conseillers.length}
                        </p>
                    </div>


                </div>

            </div>




            {/* =========================
        LISTE DES CONSEILLERS
    ========================== */}


            <h2 className="text-xl font-black mb-5">
                Liste des conseillers
                ({conseillers.length})
            </h2>



            {conseillers.map((c, index) => (

                <div
                    key={index}
                    className="bg-white border rounded-2xl p-6 mb-6 shadow"
                >


                    <h2 className="text-xl font-black text-orange-600 mb-4">
                        Conseiller N° {c.num_ordre || index + 1}
                    </h2>


                    <div className="grid md:grid-cols-3 gap-4">


                        <div>
                            <p className="text-xs text-gray-400">
                                Nom
                            </p>

                            <p className="font-bold">
                                {c.nom_conseiller}
                            </p>
                        </div>



                        <div>
                            <p className="text-xs text-gray-400">
                                Prénoms
                            </p>

                            <p className="font-bold">
                                {c.pre_conseiller}
                            </p>
                        </div>



                        <div>
                            <p className="text-xs text-gray-400">
                                Sexe
                            </p>

                            <p className="font-bold">
                                {c.sexe}
                            </p>
                        </div>



                        <div>
                            <p className="text-xs text-gray-400">
                                Date naissance
                            </p>

                            <p className="font-bold">
                                {c.date_naissance?.substring(0, 10)}
                            </p>
                        </div>



                        <div>
                            <p className="text-xs text-gray-400">
                                Profession
                            </p>

                            <p className="font-bold">
                                {c.profession}
                            </p>
                        </div>



                        <div>
                            <p className="text-xs text-gray-400">
                                CNI
                            </p>

                            <p className="font-bold">
                                {c.num_cni}
                            </p>
                        </div>


                    </div>



                    <h3 className="mt-6 font-black text-blue-600">
                        Filiation
                    </h3>


                    <p>
                        Père :
                        <b>
                            {c.nomPere} {c.prePere}
                        </b>
                    </p>


                    <p>
                        Mère :
                        <b>
                            {c.nomMere} {c.preMere}
                        </b>
                    </p>



                    <h3 className="mt-6 font-black text-green-600">
                        Pièces justificatives
                    </h3>


                    <ul>

                        {c.pieces?.map(
                            (piece: any, i: number) => (
                                <li key={i}>
                                    ✅ {piece.type_piece}
                                </li>
                            )
                        )}

                    </ul>


                    <div className="flex justify-end mt-6">

                        <button
                            onClick={() =>
                                router.push(
                                    `/formulaire?id_dossier=${dossierId}&id_conseiller=${c.id_conseiller}`
                                )
                            }
                            className="
        bg-orange-500
        text-white
        px-5
        py-2
        rounded-xl
        font-bold
        "
                        >
                            Modifier ce conseiller
                        </button>

                    </div>

                </div>



            ))}





            {/* VALIDATION FINALE */}

            <div className="flex justify-end mt-8">

                <button
                    onClick={validerDossier}
                    disabled={validation}
                    className="
            bg-green-600
            text-white
            px-8
            py-3
            rounded-xl
            font-bold
            "
                >

                    {
                        validation
                            ?
                            "Validation..."
                            :
                            "Valider définitivement le dossier"
                    }

                </button>


            </div>


        </div>
    );

}
