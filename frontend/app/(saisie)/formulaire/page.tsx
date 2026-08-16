'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';

// ============================================================
// INTERFACES
// ============================================================

interface DossierData {
    id: string;
    numeroDossier: string;
    region: string;
    circonscription: string;
    nombreConseillerDeclare: number;
    intitule: string;
    groupementParti: string;
    sigle: string;
    couleurs: string;
    id_parti: number;
}

interface DocDetails {
    fourni: boolean;
    date: string;
    lieu: string;
}

interface FormDataState {
    nom_conseiller: string;
    pre_conseiller: string;
    sexe: string;
    date_naissance: string;
    lieu_naissance: string;
    profession: string;
    domicile: string;
    adress_postale: string;

    telOrange: string;
    telMtn: string;
    telMoov: string;

    resid: string;

    num_electeur: string;
    num_cni: string;

    nationalite: string;

    naturalise: boolean;
    NumDecretNatur: string;
    DatDecretNatur: string;

    nomPere: string;
    prePere: string;
    datNaissPere: string;
    lieuNaissPere: string;
    nationPere: string;

    nomMere: string;
    preMere: string;
    datNaissMere: string;
    lieuNaissMere: string;
    nationMere: string;

    id_parti?: number;

    docs: Record<string, DocDetails>;
}

interface PieceData {
    type_piece: string;
    date_piece: string | null;
    lieu_delivrance: string | null;
}

interface ConseillerAValider {
    num_ordre: string;

    nom_conseiller: string;
    pre_conseiller: string;
    sexe: string;
    date_naissance: string;
    lieu_naissance: string;
    profession: string;
    domicile: string;
    adress_postale: string;

    telOrange: string;
    telMtn: string;
    telMoov: string;

    resid: string;
    resideCirconscription: boolean;

    num_electeur: string;
    num_cni: string;
    nationalite: string;

    NumDecretNatur?: string;
    DatDecretNatur?: string;

    nomPere: string;
    prePere: string;
    datNaissPere?: string;
    lieuNaissPere: string;
    nationPere: string;

    nomMere: string;
    preMere: string;
    datNaissMere?: string;
    lieuNaissMere: string;
    nationMere: string;

    id_dossier: number;
    id_parti?: number;
    idUtil: number;

    pieces: PieceData[];
}

// ============================================================
// COULEURS
// ============================================================

const COLOR_MAP: Record<string, string> = {
    orange: '#F97316',
    blanc: '#FFFFFF',
    vert: '#10B981',
    rouge: '#EF4444',
    bleu: '#3B82F6',
    jaune: '#EAB308',
    noir: '#000000',
    violet: '#8B5CF6',
    rose: '#EC4899',
    marron: '#78350F',
    gris: '#6B7280',
    cyan: '#06B6D4',
};

// ============================================================
// BADGES COULEURS
// ============================================================

const ColorBadges = ({
    couleursStr,
}: {
    couleursStr?: string;
}) => {
    if (!couleursStr) {
        return (
            <span className="text-gray-400 text-xs font-normal">
                Aucune
            </span>
        );
    }

    const listeCouleurs = couleursStr
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean);

    return (
        <div className="flex flex-wrap items-center gap-2 mt-1">
            {listeCouleurs.map((colorName, index) => {
                const normalized = colorName.toLowerCase();

                const hexColor =
                    COLOR_MAP[normalized] || '#CBD5E1';

                const isWhite =
                    normalized === 'blanc' ||
                    hexColor === '#FFFFFF';

                return (
                    <span
                        key={index}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 border border-slate-200 shadow-sm text-slate-800"
                    >
                        <span
                            className={`h-3.5 w-3.5 rounded-full ${
                                isWhite
                                    ? 'border border-slate-300'
                                    : ''
                            }`}
                            style={{
                                backgroundColor: hexColor,
                            }}
                        />

                        {colorName}
                    </span>
                );
            })}
        </div>
    );
};

// ============================================================
// ÉTAT INITIAL
// ============================================================

const INITIAL_FORM_STATE: FormDataState = {
    nom_conseiller: '',
    pre_conseiller: '',
    sexe: 'M',
    date_naissance: '',
    lieu_naissance: '',
    profession: '',
    domicile: '',
    adress_postale: '',

    telOrange: '',
    telMtn: '',
    telMoov: '',

    resid: 'Non',

    num_electeur: '',
    num_cni: '',

    nationalite: 'Ivoirienne',

    naturalise: false,
    NumDecretNatur: '',
    DatDecretNatur: '',

    nomPere: '',
    prePere: '',
    datNaissPere: '',
    lieuNaissPere: '',
    nationPere: '',

    nomMere: '',
    preMere: '',
    datNaissMere: '',
    lieuNaissMere: '',
    nationMere: '',

    docs: {
        EXTRAIT_NAISSANCE: {
            fourni: false,
            date: '',
            lieu: '',
        },

        CERTIFICAT_NATIONALITE: {
            fourni: false,
            date: '',
            lieu: '',
        },

        CASIER_JUDICIAIRE: {
            fourni: false,
            date: '',
            lieu: '',
        },

        ATTESTATION_FISCALE: {
            fourni: false,
            date: '',
            lieu: '',
        },

        ATTESTATION_RESIDENCE: {
            fourni: false,
            date: '',
            lieu: '',
        },

        DECLARATION_CANDIDATURE: {
            fourni: false,
            date: '',
            lieu: '',
        },

        LETTRE_INVESTITURE: {
            fourni: false,
            date: '',
            lieu: '',
        },

        RECU_CAUTIONNEMENT: {
            fourni: false,
            date: '',
            lieu: '',
        },
    },
};

// ============================================================
// COMPOSANT INFO VERIFICATION
// ============================================================

function InfoVerification({
    label,
    value,
}: {
    label: string;
    value: any;
}) {
    return (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-[10px] font-black uppercase text-slate-400 mb-1">
                {label}
            </p>

            <p className="text-sm font-bold text-slate-800 whitespace-pre-wrap break-words">
                {value || 'Non renseigné'}
            </p>
        </div>
    );
}

// ============================================================
// COMPOSANT PRINCIPAL
// ============================================================

export default function FormulaireCompletCandidat() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // ========================================================
    // PARAMÈTRES URL
    // ========================================================

    const dossierId = searchParams.get('id_dossier');
    const idConseiller = searchParams.get('id_conseiller');
    const ordreParam = searchParams.get('ordre');

    const agentName = 'Agent de Saisie';

    // ========================================================
    // ÉTATS GÉNÉRAUX
    // ========================================================

    const [errorMessage, setErrorMessage] =
        useState('');

    const [showHeader, setShowHeader] =
        useState(true);

    const [lastScrollY, setLastScrollY] =
        useState(0);

    // ========================================================
    // MODALES
    // ========================================================

    const [showSuccessModal, setShowSuccessModal] =
        useState(false);

    const [showVerificationModal, setShowVerificationModal] =
        useState(false);

    const [conseillerAValider, setConseillerAValider] =
        useState<ConseillerAValider | null>(null);

    const [successMessage, setSuccessMessage] =
        useState('');

    // ========================================================
    // CHARGEMENT / ENREGISTREMENT
    // ========================================================

    const [loading, setLoading] =
        useState(true);

    const [submitting, setSubmitting] =
        useState(false);

    // ========================================================
    // MODE MODIFICATION
    // ========================================================

    const modeModification = !!ordreParam;

    // ========================================================
    // DONNÉES DOSSIER
    // ========================================================

    const [dossier, setDossier] =
        useState<DossierData | null>(null);

    // ========================================================
    // CONSEILLER ACTUEL
    // ========================================================

    const [conseillerActuel, setConseillerActuel] =
        useState(
            ordreParam
                ? Number(ordreParam)
                : 1
        );

    // ========================================================
    // FORMULAIRE
    // ========================================================

    const [formData, setFormData] =
        useState<FormDataState>(
            INITIAL_FORM_STATE
        );

    // ========================================================
    // CHARGEMENT DU DOSSIER
    // ========================================================

    useEffect(() => {
        const chargerDossier = async () => {
            if (!dossierId) {
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(
                    `http://localhost:4000/dossiers/${dossierId}`
                );

                if (!response.ok) {
                    throw new Error(
                        'Dossier introuvable.'
                    );
                }

                const d = await response.json();

                console.log(
                    'Dossier reçu :',
                    d
                );

                console.log(
                    'Couleurs :',
                    d.couleur1,
                    d.couleur2,
                    d.couleur3
                );

                // ------------------------------------------------
                // Nombre de conseillers
                // On accepte plusieurs noms possibles suivant
                // la réponse actuelle de ton backend.
                // ------------------------------------------------

                const nombreConseillers =
                    Number(
                        d.nombreConseillersDeclare ??
                        d.nombreConseillerDeclare ??
                        d.nombreConseillers ??
                        d.circonscription?.nombreConseillersDeclare ??
                        d.circonscription?.quotaMax ??
                        0
                    );

                setDossier({
                    id: String(
                        d.id_dossier
                    ),

                    numeroDossier:
                        d.num_dossier || '',

                    region:
                        d.region?.lib_reg || '',

                    circonscription:
                        d.circonscription
                            ?.lib_circon || '',

                    nombreConseillerDeclare:
                        nombreConseillers,

                    intitule:
                        d.intituleDoss || '',

                    groupementParti:
                        d.partiPolitique
                            ?.libParti || '',

                    sigle:
                        d.sigle || '',

                    couleurs: [
                        d.couleur1?.libelle ??
                            d.couleur1,

                        d.couleur2?.libelle ??
                            d.couleur2,

                        d.couleur3?.libelle ??
                            d.couleur3,
                    ]
                        .filter(Boolean)
                        .join(', '),

                    id_parti:
                        Number(
                            d.id_parti ?? 0
                        ),
                });

            } catch (error) {
                console.error(
                    'Erreur chargement dossier :',
                    error
                );

                setErrorMessage(
                    'Impossible de charger les informations du dossier.'
                );
            } finally {
                setLoading(false);
            }
        };

        chargerDossier();
    }, [dossierId]);

    // ========================================================
    // CONVERSION DES PIÈCES BACKEND → FORMULAIRE
    // ========================================================

    const convertirPiecesEnDocs = (
        piecesBackend: any[]
    ): Record<string, DocDetails> => {
        const docs = JSON.parse(
            JSON.stringify(
                INITIAL_FORM_STATE.docs
            )
        ) as Record<
            string,
            DocDetails
        >;

        if (!Array.isArray(piecesBackend)) {
            return docs;
        }

        piecesBackend.forEach((piece) => {
            if (!piece?.type_piece) {
                return;
            }

            const type =
                String(
                    piece.type_piece
                )
                    .trim()
                    .toUpperCase();

            if (!docs[type]) {
                return;
            }

            docs[type] = {
                fourni: true,

                date:
                    piece.date_piece
                        ? String(
                              piece.date_piece
                          ).substring(0, 10)
                        : '',

                lieu:
                    piece.lieu_delivrance ||
                    '',
            };
        });

        return docs;
    };

    // ========================================================
    // CHARGEMENT DU CONSEILLER
    // ========================================================

    useEffect(() => {
        const fetchCandidatData = async () => {
            if (!dossierId) {
                return;
            }

            // -----------------------------------------------
            // CAS NORMAL :
            // On est en train de saisir un nouveau conseiller.
            // -----------------------------------------------

            if (!ordreParam) {
                setFormData(
                    INITIAL_FORM_STATE
                );

                return;
            }

            try {
                setLoading(true);

                const response = await fetch(
                    `http://localhost:4000/conseillers/dossier/${dossierId}`
                );

                console.log(
                    'Status API conseillers :',
                    response.status
                );

                if (!response.ok) {
                    throw new Error(
                        'Impossible de récupérer les conseillers.'
                    );
                }

                const data =
                    await response.json();

                console.log(
                    'Conseillers reçus :',
                    data
                );

                if (
                    Array.isArray(data) &&
                    data.length > 0
                ) {
                    const conseiller =
                        data.find(
                            (c: any) =>
                                Number(
                                    c.num_ordre
                                ) ===
                                Number(
                                    ordreParam
                                )
                        );

                    if (conseiller) {
                        setFormData({
                            ...INITIAL_FORM_STATE,

                            ...conseiller,

                            docs:
                                convertirPiecesEnDocs(
                                    conseiller.pieces
                                ),
                        });

                        setConseillerActuel(
                            Number(
                                ordreParam
                            )
                        );

                    } else {
                        setFormData(
                            INITIAL_FORM_STATE
                        );
                    }

                } else {
                    setFormData(
                        INITIAL_FORM_STATE
                    );
                }

            } catch (error) {
                console.error(
                    'Erreur récupération conseiller :',
                    error
                );

                setFormData(
                    INITIAL_FORM_STATE
                );
            } finally {
                setLoading(false);
            }
        };

        fetchCandidatData();
    }, [dossierId, ordreParam]);

    // ========================================================
    // HEADER SCROLL
    // ========================================================

    useEffect(() => {
        const controlNavbar = () => {
            if (
                typeof window !==
                'undefined'
            ) {
                if (
                    window.scrollY >
                        lastScrollY &&
                    window.scrollY > 100
                ) {
                    setShowHeader(false);
                } else {
                    setShowHeader(true);
                }

                setLastScrollY(
                    window.scrollY
                );
            }
        };

        window.addEventListener(
            'scroll',
            controlNavbar
        );

        return () => {
            window.removeEventListener(
                'scroll',
                controlNavbar
            );
        };
    }, [lastScrollY]);

    // ========================================================
    // CHANGEMENT INPUT
    // ========================================================

    const handleInputChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement
        >
    ) => {
        const {
            name,
            value,
            type,
        } = e.target;

        if (type === 'checkbox') {
            const checked =
                (
                    e.target as HTMLInputElement
                ).checked;

            setFormData((prev) => ({
                ...prev,
                [name]: checked,
            }));

        } else {
            setFormData((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    // ========================================================
    // CHANGEMENT PIÈCE
    // ========================================================

    const handleDocChange = (
        docName: string,
        field: string,
        value: any
    ) => {
        setFormData((prev) => ({
            ...prev,

            docs: {
                ...prev.docs,

                [docName]: {
                    ...prev.docs[
                        docName
                    ],

                    [field]: value,
                },
            },
        }));
    };

    // ========================================================
    // REMPLISSAGE TEST
    // ========================================================

    const remplirChampsTest = () => {
        setFormData({
            nom_conseiller:
                'Kouassi',

            pre_conseiller:
                'Jean Patrick',

            sexe: 'M',

            date_naissance:
                '1990-05-15',

            lieu_naissance:
                'Abobo',

            profession:
                'Ingénieur Informatique',

            domicile:
                'Abobo Dokui, Rue C12',

            adress_postale:
                '01 BP 452 Abidjan',

            telOrange:
                '0707070707',

            telMtn:
                '0505050505',

            telMoov:
                '0101010101',

            resid:
                'Oui',

            num_electeur:
                'E123456789',

            num_cni:
                'C0012345678',

            nationalite:
                'Ivoirienne',

            naturalise:
                false,

            NumDecretNatur:
                '',

            DatDecretNatur:
                '',

            nomPere:
                'Kouassi',

            prePere:
                'Amadou',

            datNaissPere:
                '1960-02-10',

            lieuNaissPere:
                'Bouaké',

            nationPere:
                'Ivoirienne',

            nomMere:
                'Loukou',

            preMere:
                'Awa',

            datNaissMere:
                '1965-11-22',

            lieuNaissMere:
                'Yamoussoukro',

            nationMere:
                'Ivoirienne',

            docs: {
                ...INITIAL_FORM_STATE.docs,

                EXTRAIT_NAISSANCE: {
                    fourni: true,
                    date: '2026-01-15',
                    lieu: 'Abidjan',
                },

                CERTIFICAT_NATIONALITE: {
                    fourni: true,
                    date: '2026-02-10',
                    lieu: 'Abidjan',
                },

                CASIER_JUDICIAIRE: {
                    fourni: true,
                    date: '2026-02-20',
                    lieu: 'Abidjan',
                },
            },
        });
    };

    // ========================================================
    // ANNULER SAISIE
    // ========================================================

    const handleAnnulerSaisie = () => {
        const confirmation =
            window.confirm(
                'Voulez-vous vraiment vider tous les champs de ce formulaire ?'
            );

        if (confirmation) {
            setFormData(
                INITIAL_FORM_STATE
            );
        }
    };

    // ========================================================
    // PRÉPARATION DU CONSEILLER
    //
    // IMPORTANT :
    // Aucun POST ici.
    //
    // Cette fonction prépare seulement les données
    // et ouvre la modale de vérification.
    // ========================================================

    const handleSuivantOuTerminer = (
        e: React.FormEvent
    ) => {
        e.preventDefault();

        // ----------------------------------------------------
        // 1. Vérification dossier
        // ----------------------------------------------------

        if (!dossierId) {
            setErrorMessage(
                'Le dossier est introuvable. Impossible de continuer.'
            );

            return;
        }

        if (!dossier) {
            setErrorMessage(
                'Les informations du dossier ne sont pas encore disponibles.'
            );

            return;
        }

        // ----------------------------------------------------
        // 2. Champs obligatoires
        // ----------------------------------------------------

        const champsObligatoires = [
            {
                valeur:
                    formData.nom_conseiller,
                nom:
                    'Nom du conseiller',
            },

            {
                valeur:
                    formData.pre_conseiller,
                nom:
                    'Prénoms du conseiller',
            },

            {
                valeur:
                    formData.sexe,
                nom: 'Sexe',
            },

            {
                valeur:
                    formData.date_naissance,
                nom:
                    'Date de naissance',
            },

            {
                valeur:
                    formData.lieu_naissance,
                nom:
                    'Lieu de naissance',
            },

            {
                valeur:
                    formData.profession,
                nom:
                    'Profession',
            },

            {
                valeur:
                    formData.domicile,
                nom:
                    'Domicile',
            },

            {
                valeur:
                    formData.resid,
                nom:
                    'Résidence dans la circonscription',
            },

            {
                valeur:
                    formData.num_cni,
                nom:
                    'N° CNI ou MNI',
            },

            {
                valeur:
                    formData.num_electeur,
                nom:
                    'N° Carte Électeur',
            },

            {
                valeur:
                    formData.nomPere,
                nom:
                    'Nom du père',
            },

            {
                valeur:
                    formData.prePere,
                nom:
                    'Prénoms du père',
            },

            {
                valeur:
                    formData.lieuNaissPere,
                nom:
                    'Lieu de naissance du père',
            },

            {
                valeur:
                    formData.nationPere,
                nom:
                    'Nationalité du père',
            },

            {
                valeur:
                    formData.nomMere,
                nom:
                    'Nom de la mère',
            },

            {
                valeur:
                    formData.preMere,
                nom:
                    'Prénoms de la mère',
            },

            {
                valeur:
                    formData.lieuNaissMere,
                nom:
                    'Lieu de naissance de la mère',
            },

            {
                valeur:
                    formData.nationMere,
                nom:
                    'Nationalité de la mère',
            },
        ];

        const champManquant =
            champsObligatoires.find(
                (champ) =>
                    !champ.valeur ||
                    !String(
                        champ.valeur
                    ).trim()
            );

        if (champManquant) {
            setErrorMessage(
                `Veuillez renseigner le champ obligatoire : ${champManquant.nom}.`
            );

            return;
        }

        // ----------------------------------------------------
        // 3. Validation dates
        // ----------------------------------------------------

        if (
            formData.date_naissance &&
            Number.isNaN(
                new Date(
                    formData.date_naissance
                ).getTime()
            )
        ) {
            setErrorMessage(
                'La date de naissance est invalide.'
            );

            return;
        }

        if (
            formData.datNaissPere &&
            Number.isNaN(
                new Date(
                    formData.datNaissPere
                ).getTime()
            )
        ) {
            setErrorMessage(
                'La date de naissance du père est invalide.'
            );

            return;
        }

        if (
            formData.datNaissMere &&
            Number.isNaN(
                new Date(
                    formData.datNaissMere
                ).getTime()
            )
        ) {
            setErrorMessage(
                'La date de naissance de la mère est invalide.'
            );

            return;
        }

        // ----------------------------------------------------
        // 4. Naturalisation
        // ----------------------------------------------------

        if (formData.naturalise) {
            if (
                !formData.NumDecretNatur?.trim()
            ) {
                setErrorMessage(
                    'Veuillez renseigner le numéro du décret de naturalisation.'
                );

                return;
            }

            if (
                !formData.DatDecretNatur
            ) {
                setErrorMessage(
                    'Veuillez renseigner la date du décret de naturalisation.'
                );

                return;
            }
        }

        // ----------------------------------------------------
        // 5. Construction des pièces
        // ----------------------------------------------------

        const pieces: PieceData[] =
            Object.entries(
                formData.docs
            )
                .filter(
                    ([, doc]) =>
                        doc.fourni
                )
                .map(
                    ([type, doc]) => ({
                        type_piece:
                            type
                                .trim()
                                .toUpperCase(),

                        date_piece:
                            doc.date ||
                            null,

                        lieu_delivrance:
                            doc.lieu?.trim()
                                ? doc.lieu.trim()
                                : null,
                    })
                );

        console.log(
            'PIÈCES À VÉRIFIER :',
            pieces
        );

        // ----------------------------------------------------
        // 6. Construction conseiller
        // ----------------------------------------------------

        const conseillerData: ConseillerAValider =
            {
                num_ordre:
                    String(
                        conseillerActuel
                    ),

                nom_conseiller:
                    formData.nom_conseiller.trim(),

                pre_conseiller:
                    formData.pre_conseiller.trim(),

                sexe:
                    formData.sexe.trim(),

                date_naissance:
                    formData.date_naissance,

                lieu_naissance:
                    formData.lieu_naissance.trim(),

                profession:
                    formData.profession.trim(),

                domicile:
                    formData.domicile.trim(),

                adress_postale:
                    formData.adress_postale?.trim() ||
                    '',

                telOrange:
                    formData.telOrange?.trim() ||
                    '',

                telMtn:
                    formData.telMtn?.trim() ||
                    '',

                telMoov:
                    formData.telMoov?.trim() ||
                    '',

                resid:
                    formData.resid,

                resideCirconscription:
                    formData.resid ===
                    'Oui',

                num_electeur:
                    formData.num_electeur.trim(),

                num_cni:
                    formData.num_cni.trim(),

                nationalite:
                    formData.nationalite?.trim() ||
                    'Ivoirienne',

                NumDecretNatur:
                    formData.naturalise &&
                    formData.NumDecretNatur?.trim()
                        ? formData.NumDecretNatur.trim()
                        : undefined,

                DatDecretNatur:
                    formData.naturalise &&
                    formData.DatDecretNatur
                        ? formData.DatDecretNatur
                        : undefined,

                nomPere:
                    formData.nomPere.trim(),

                prePere:
                    formData.prePere.trim(),

                datNaissPere:
                    formData.datNaissPere ||
                    undefined,

                lieuNaissPere:
                    formData.lieuNaissPere.trim(),

                nationPere:
                    formData.nationPere.trim(),

                nomMere:
                    formData.nomMere.trim(),

                preMere:
                    formData.preMere.trim(),

                datNaissMere:
                    formData.datNaissMere ||
                    undefined,

                lieuNaissMere:
                    formData.lieuNaissMere.trim(),

                nationMere:
                    formData.nationMere.trim(),

                id_dossier:
                    Number(dossierId),

                id_parti:
                    dossier.id_parti
                        ? Number(
                              dossier.id_parti
                          )
                        : undefined,

                idUtil: 1,

                pieces,
            };

        // ----------------------------------------------------
        // 7. STOCKAGE TEMPORAIRE
        // ----------------------------------------------------

        console.log(
            '===================================='
        );

        console.log(
            'CONSEILLER À VÉRIFIER :'
        );

        console.log(
            conseillerData
        );

        console.log(
            '===================================='
        );

        setConseillerAValider(
            conseillerData
        );

        // ----------------------------------------------------
        // 8. OUVERTURE MODALE
        // ----------------------------------------------------

        setShowVerificationModal(
            true
        );
    };

    // ========================================================
    // CONFIRMATION ET ENREGISTREMENT
    //
    // C'EST ICI SEULEMENT que le POST est effectué.
    // ========================================================

    const confirmerEnregistrementConseiller =
        async () => {
            if (!conseillerAValider) {
                setErrorMessage(
                    'Aucun conseiller à enregistrer.'
                );

                return;
            }

            try {
                setSubmitting(true);
                setErrorMessage('');

                console.log(
                    '===================================='
                );

                console.log(
                    'CONFIRMATION DU CONSEILLER'
                );

                console.log(
                    'Données envoyées au backend :',
                    conseillerAValider
                );

                console.log(
                    '===================================='
                );

                // ------------------------------------------------
                // POST VERS NESTJS
                // ------------------------------------------------

                const apiResponse =
                    await fetch(
                        'http://localhost:4000/conseillers',
                        {
                            method: 'POST',

                            headers: {
                                'Content-Type':
                                    'application/json',
                            },

                            body: JSON.stringify(
                                conseillerAValider
                            ),
                        }
                    );

                // ------------------------------------------------
                // LECTURE RÉPONSE
                // ------------------------------------------------

                const apiResponseText =
                    await apiResponse.text();

                console.log(
                    'Réponse serveur :',
                    apiResponseText
                );

                let apiResult: any =
                    null;

                try {
                    apiResult =
                        apiResponseText
                            ? JSON.parse(
                                  apiResponseText
                              )
                            : null;
                } catch {
                    throw new Error(
                        'Le serveur a retourné une réponse invalide.'
                    );
                }

                // ------------------------------------------------
                // ERREUR API
                // ------------------------------------------------

                if (!apiResponse.ok) {
                    console.error(
                        'Erreur API :',
                        apiResult
                    );

                    let messageErreur =
                        "Impossible d'enregistrer le conseiller.";

                    if (
                        apiResult?.message
                    ) {
                        if (
                            Array.isArray(
                                apiResult.message
                            )
                        ) {
                            messageErreur =
                                apiResult.message.join(
                                    '\n'
                                );
                        } else {
                            messageErreur =
                                String(
                                    apiResult.message
                                );
                        }
                    }

                    throw new Error(
                        messageErreur
                    );
                }

                // ------------------------------------------------
                // SUCCÈS
                // ------------------------------------------------

                console.log(
                    'Conseiller enregistré :',
                    apiResult
                );

                setSubmitting(false);

                setShowVerificationModal(
                    false
                );

                setConseillerAValider(
                    null
                );

                setSuccessMessage(
                    `Le conseiller n°${conseillerActuel} a été enregistré avec succès.`
                );

                setShowSuccessModal(
                    true
                );

                // ------------------------------------------------
                // PASSAGE CONSEILLER SUIVANT
                // ------------------------------------------------

                setTimeout(() => {
                    setShowSuccessModal(
                        false
                    );

                    // --------------------------------------------
                    // IL RESTE DES CONSEILLERS
                    // --------------------------------------------

                    if (
                        dossier &&
                        conseillerActuel <
                            dossier.nombreConseillerDeclare
                    ) {
                        const prochainConseiller =
                            conseillerActuel +
                            1;

                        setConseillerActuel(
                            prochainConseiller
                        );

                        setFormData(
                            INITIAL_FORM_STATE
                        );

                        window.scrollTo(
                            {
                                top: 0,
                                behavior:
                                    'smooth',
                            }
                        );

                        return;
                    }

                    // --------------------------------------------
                    // DERNIER CONSEILLER
                    // --------------------------------------------

                    router.push(
                        `/confirmation?id_dossier=${dossierId}`
                    );
                }, 1800);

            } catch (error: any) {
                console.error(
                    '===================================='
                );

                console.error(
                    'ERREUR ENREGISTREMENT CONSEILLER'
                );

                console.error(
                    error
                );

                console.error(
                    '===================================='
                );

                setSubmitting(false);

                setErrorMessage(
                    error?.message ||
                        "Une erreur est survenue pendant l'enregistrement du conseiller."
                );
            }
        };

    // ========================================================
    // DÉCONNEXION
    // ========================================================

    const handleLogout = (
        event: React.MouseEvent<HTMLButtonElement>
    ): void => {
        event.preventDefault();

        router.push('/');
    };

    // ========================================================
    // CHARGEMENT
    // ========================================================

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
                <div className="flex flex-col items-center space-y-4">
                    <div className="h-12 w-12 border-4 border-[#E27D24] border-t-transparent rounded-full animate-spin" />

                    <p className="text-sm font-bold text-slate-600">
                        Chargement du dossier...
                    </p>
                </div>
            </div>
        );
    }

    // ========================================================
    // RENDU
    // ========================================================

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans relative">

            {/* =====================================================
                MODALE DE VÉRIFICATION
            ====================================================== */}

            {showVerificationModal &&
                conseillerAValider && (
                    <div className="fixed inset-0 z-[400] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">

                        <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">

                            {/* EN-TÊTE */}

                            <div className="px-8 py-6 border-b border-gray-200 flex items-center justify-between">

                                <div>
                                    <h2 className="text-2xl font-black text-slate-800">
                                        Vérification des informations
                                    </h2>

                                    <p className="text-sm text-slate-500 mt-1">
                                        Vérifiez attentivement les informations du conseiller avant l'enregistrement.
                                    </p>
                                </div>

                                <div className="bg-orange-100 text-[#E27D24] px-4 py-2 rounded-xl font-black">
                                    N°{' '}
                                    {
                                        conseillerAValider.num_ordre
                                    }
                                </div>
                            </div>

                            {/* CONTENU */}

                            <div className="p-8 overflow-y-auto max-h-[60vh]">

                                {/* IDENTITÉ */}

                                <div className="mb-6">
                                    <h3 className="text-sm font-black uppercase tracking-wider text-[#E27D24] mb-4">
                                        Identité du conseiller
                                    </h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                        <InfoVerification
                                            label="Nom"
                                            value={
                                                conseillerAValider.nom_conseiller
                                            }
                                        />

                                        <InfoVerification
                                            label="Prénoms"
                                            value={
                                                conseillerAValider.pre_conseiller
                                            }
                                        />

                                        <InfoVerification
                                            label="Sexe"
                                            value={
                                                conseillerAValider.sexe
                                            }
                                        />

                                        <InfoVerification
                                            label="Date de naissance"
                                            value={
                                                conseillerAValider.date_naissance
                                            }
                                        />

                                        <InfoVerification
                                            label="Lieu de naissance"
                                            value={
                                                conseillerAValider.lieu_naissance
                                            }
                                        />

                                        <InfoVerification
                                            label="Profession"
                                            value={
                                                conseillerAValider.profession
                                            }
                                        />

                                        <InfoVerification
                                            label="Domicile"
                                            value={
                                                conseillerAValider.domicile
                                            }
                                        />

                                        <InfoVerification
                                            label="Adresse postale"
                                            value={
                                                conseillerAValider.adress_postale
                                            }
                                        />

                                        <InfoVerification
                                            label="Contact Orange"
                                            value={
                                                conseillerAValider.telOrange
                                            }
                                        />

                                        <InfoVerification
                                            label="Contact MTN"
                                            value={
                                                conseillerAValider.telMtn
                                            }
                                        />

                                        <InfoVerification
                                            label="Contact Moov"
                                            value={
                                                conseillerAValider.telMoov
                                            }
                                        />

                                        <InfoVerification
                                            label="Résidence dans la circonscription"
                                            value={
                                                conseillerAValider.resid
                                            }
                                        />
                                    </div>
                                </div>

                                {/* IDENTIFICATION */}

                                <div className="mb-6">
                                    <h3 className="text-sm font-black uppercase tracking-wider text-blue-600 mb-4">
                                        Identification
                                    </h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                        <InfoVerification
                                            label="N° CNI / MNI"
                                            value={
                                                conseillerAValider.num_cni
                                            }
                                        />

                                        <InfoVerification
                                            label="N° Carte Électeur"
                                            value={
                                                conseillerAValider.num_electeur
                                            }
                                        />

                                        <InfoVerification
                                            label="Nationalité"
                                            value={
                                                conseillerAValider.nationalite
                                            }
                                        />

                                        <InfoVerification
                                            label="Naturalisé(e)"
                                            value={
                                                formData.naturalise
                                                    ? 'Oui'
                                                    : 'Non'
                                            }
                                        />

                                        {conseillerAValider.NumDecretNatur && (
                                            <InfoVerification
                                                label="N° Décret Naturalisation"
                                                value={
                                                    conseillerAValider.NumDecretNatur
                                                }
                                            />
                                        )}

                                        {conseillerAValider.DatDecretNatur && (
                                            <InfoVerification
                                                label="Date Décret Naturalisation"
                                                value={
                                                    conseillerAValider.DatDecretNatur
                                                }
                                            />
                                        )}
                                    </div>
                                </div>

                                {/* FILIATION */}

                                <div className="mb-6">
                                    <h3 className="text-sm font-black uppercase tracking-wider text-purple-600 mb-4">
                                        Filiation
                                    </h3>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                        <InfoVerification
                                            label="Nom du père"
                                            value={
                                                conseillerAValider.nomPere
                                            }
                                        />

                                        <InfoVerification
                                            label="Prénoms du père"
                                            value={
                                                conseillerAValider.prePere
                                            }
                                        />

                                        <InfoVerification
                                            label="Date de naissance du père"
                                            value={
                                                conseillerAValider.datNaissPere
                                            }
                                        />

                                        <InfoVerification
                                            label="Lieu de naissance du père"
                                            value={
                                                conseillerAValider.lieuNaissPere
                                            }
                                        />

                                        <InfoVerification
                                            label="Nationalité du père"
                                            value={
                                                conseillerAValider.nationPere
                                            }
                                        />

                                        <InfoVerification
                                            label="Nom de la mère"
                                            value={
                                                conseillerAValider.nomMere
                                            }
                                        />

                                        <InfoVerification
                                            label="Prénoms de la mère"
                                            value={
                                                conseillerAValider.preMere
                                            }
                                        />

                                        <InfoVerification
                                            label="Date de naissance de la mère"
                                            value={
                                                conseillerAValider.datNaissMere
                                            }
                                        />

                                        <InfoVerification
                                            label="Lieu de naissance de la mère"
                                            value={
                                                conseillerAValider.lieuNaissMere
                                            }
                                        />

                                        <InfoVerification
                                            label="Nationalité de la mère"
                                            value={
                                                conseillerAValider.nationMere
                                            }
                                        />
                                    </div>
                                </div>

                                {/* PIÈCES */}

                                <div>
                                    <h3 className="text-sm font-black uppercase tracking-wider text-emerald-600 mb-4">
                                        Pièces justificatives
                                    </h3>

                                    {conseillerAValider
                                        .pieces
                                        ?.length === 0 ? (
                                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center">
                                            <p className="text-sm font-bold text-slate-500">
                                                Aucune pièce déclarée comme fournie.
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            {conseillerAValider.pieces.map(
                                                (
                                                    piece,
                                                    index
                                                ) => (
                                                    <div
                                                        key={
                                                            index
                                                        }
                                                        className="bg-emerald-50 border border-emerald-100 rounded-xl p-4"
                                                    >
                                                        <p className="font-bold text-slate-700">
                                                            {
                                                                piece.type_piece
                                                            }
                                                        </p>

                                                        <p className="text-sm text-slate-500">
                                                            Date :{' '}
                                                            {piece.date_piece ||
                                                                'Non renseignée'}
                                                        </p>

                                                        <p className="text-sm text-slate-500">
                                                            Lieu :{' '}
                                                            {piece.lieu_delivrance ||
                                                                'Non renseigné'}
                                                        </p>
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* BOUTONS */}

                            <div className="px-8 py-6 border-t border-gray-200 bg-slate-50 flex justify-end gap-4">

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowVerificationModal(
                                            false
                                        );

                                        // IMPORTANT :
                                        // On conserve conseillerAValider
                                        // afin de pouvoir le reconstruire
                                        // après modification du formulaire.
                                        setConseillerAValider(
                                            null
                                        );
                                    }}
                                    className="px-6 py-3 rounded-xl border border-gray-300 text-gray-600 font-bold hover:bg-gray-100"
                                >
                                    Modifier
                                </button>

                                <button
                                    type="button"
                                    onClick={
                                        confirmerEnregistrementConseiller
                                    }
                                    disabled={
                                        submitting
                                    }
                                    className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-black hover:bg-emerald-700 disabled:opacity-50"
                                >
                                    {submitting
                                        ? 'Enregistrement...'
                                        : 'Confirmer et enregistrer'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            {/* =====================================================
                MODALE SUCCÈS
            ====================================================== */}

            {showSuccessModal && (
                <div className="fixed inset-0 z-[500] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">

                    <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">

                        <div className="mx-auto h-20 w-20 rounded-full bg-emerald-100 flex items-center justify-center mb-5">
                            <svg
                                className="w-10 h-10 text-emerald-600"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>

                        <h3 className="text-2xl font-black text-slate-800">
                            Enregistrement réussi
                        </h3>

                        <p className="mt-3 text-sm text-slate-500 font-medium">
                            {successMessage}
                        </p>

                        <div className="mt-6 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 animate-loading-bar" />
                        </div>
                    </div>
                </div>
            )}

            {/* =====================================================
                MODALE ERREUR
            ====================================================== */}

            {errorMessage && (
                <div className="fixed inset-0 z-[600] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">

                    <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center border border-red-100">

                        <div className="mx-auto h-16 w-16 rounded-full bg-red-100 flex items-center justify-center mb-5">

                            <svg
                                className="w-8 h-8 text-red-600"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 9v3m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
                                />
                            </svg>
                        </div>

                        <h3 className="text-xl font-black text-gray-800">
                            Enregistrement impossible
                        </h3>

                        <p className="mt-3 text-sm text-gray-500 font-medium whitespace-pre-line">
                            {errorMessage}
                        </p>

                        <button
                            type="button"
                            onClick={() =>
                                setErrorMessage(
                                    ''
                                )
                            }
                            className="mt-6 w-full py-3 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 transition"
                        >
                            Compris
                        </button>
                    </div>
                </div>
            )}

            {/* =====================================================
                HEADER
            ====================================================== */}

            <header
                className={`no-print bg-white border-b border-gray-200 shadow-sm px-6 py-4 flex items-center justify-between fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
                    showHeader
                        ? 'translate-y-0'
                        : '-translate-y-full'
                }`}
            >
                <div className="flex items-center space-x-4">

                    <Image
                        src="/logo cei.png"
                        alt="Logo CEI"
                        width={80}
                        height={80}
                        priority
                    />

                    <div className="hidden md:block">
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                            Commission Électorale Indépendante
                        </p>

                        <p className="text-sm font-extrabold text-gray-800 tracking-tight">
                            Saisie des Dossiers
                        </p>
                    </div>
                </div>

                <div className="hidden lg:block bg-orange-50 border border-orange-200 px-4 py-2 rounded-full">
                    <span className="text-sm font-semibold text-[#E27D24] flex items-center gap-2">

                        <span className="h-2 w-2 rounded-full bg-[#E27D24] animate-pulse" />

                        Saisie des Candidatures
                    </span>
                </div>

                <div className="flex items-center space-x-4">

                    <div className="flex items-center space-x-3">

                        <div className="text-right">
                            <p className="text-sm font-bold text-gray-800">
                                {agentName}
                            </p>
                        </div>

                        <div className="h-10 w-10 rounded-full bg-[#E27D24] text-white flex items-center justify-center font-bold shadow-md">
                            {agentName
                                .split(' ')
                                .map(
                                    (n) =>
                                        n[0]
                                )
                                .join('')}
                        </div>
                    </div>

                    <div className="h-8 w-px bg-gray-200" />

                    <button
                        type="button"
                        onClick={
                            handleLogout
                        }
                        title="Se déconnecter"
                        className="p-2.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-150"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                            />
                        </svg>
                    </button>
                </div>
            </header>

            {/* =====================================================
                CONTENU PRINCIPAL
            ====================================================== */}

            <main className="flex-1 w-full pt-28 px-4 md:px-8 pb-12 max-w-[1600px] mx-auto space-y-8">

                {/* =================================================
                    RÉCAPITULATIF DOSSIER
                ================================================== */}

                <section className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">

                    <h2 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] mb-4 flex items-center">
                        <span className="h-px w-8 bg-gray-200 mr-3" />

                        Informations du Dossier

                        <span className="h-px w-8 bg-gray-200 ml-3" />
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 items-start">

                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">
                                N° Dossier
                            </p>

                            <p className="text-sm font-bold text-gray-700 font-mono">
                                {
                                    dossier?.numeroDossier
                                }
                            </p>
                        </div>

                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">
                                Région
                            </p>

                            <p className="text-sm font-bold text-gray-700">
                                {
                                    dossier?.region
                                }
                            </p>
                        </div>

                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">
                                Circonscription
                            </p>

                            <p className="text-sm font-bold text-gray-700">
                                {
                                    dossier?.circonscription
                                }
                            </p>
                        </div>

                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">
                                Total Conseillers
                            </p>

                            <p className="text-sm font-bold text-gray-700">
                                {
                                    dossier?.nombreConseillerDeclare
                                }
                            </p>
                        </div>

                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">
                                Intitulé
                            </p>

                            <p className="text-sm font-bold text-gray-700">
                                {
                                    dossier?.intitule
                                }
                            </p>
                        </div>

                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">
                                Groupement/Parti
                            </p>

                            <p className="text-sm font-bold text-gray-700">
                                {
                                    dossier?.groupementParti
                                }
                            </p>
                        </div>

                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">
                                Sigle
                            </p>

                            <p className="text-sm font-bold text-gray-700">
                                {
                                    dossier?.sigle
                                }
                            </p>
                        </div>

                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">
                                Couleur(s)
                            </p>

                            <ColorBadges
                                couleursStr={
                                    dossier?.couleurs
                                }
                            />
                        </div>
                    </div>
                </section>

                {/* =================================================
                    FORMULAIRE
                ================================================== */}

                <form
                    onSubmit={
                        handleSuivantOuTerminer
                    }
                    className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start"
                >

                    {/* =================================================
                        COLONNE GAUCHE
                    ================================================== */}

                    <div className="xl:col-span-7 space-y-8">

                        {/* =============================================
                            ÉTAT CIVIL
                        ============================================== */}

                        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">

                            <div className="flex items-center justify-between mb-6">

                                <h3 className="text-lg font-black text-gray-900 flex items-center">

                                    <span className="bg-orange-100 text-[#E27D24] h-8 w-8 rounded-lg flex items-center justify-center mr-3 text-sm">
                                        01
                                    </span>

                                    Identité du candidat
                                </h3>

                                <button
                                    type="button"
                                    onClick={
                                        remplirChampsTest
                                    }
                                    className="px-3 py-1.5 text-xs font-bold bg-slate-100 text-slate-600 rounded-xl border border-slate-200 hover:bg-orange-100 hover:text-[#E27D24] hover:border-orange-200 transition-all active:scale-95"
                                >
                                    ⚡ Remplir Auto (Test)
                                </button>
                            </div>

                            {/* NUMÉRO ORDRE */}

                            <div className="mb-6 bg-slate-50 border border-slate-200 rounded-xl p-3 inline-flex items-center space-x-3">

                                <label
                                    htmlFor="numero_ordre"
                                    className="text-xs font-black uppercase text-slate-500"
                                >
                                    N° d'ordre :
                                </label>

                                <input
                                    type="text"
                                    id="numero_ordre"
                                    value={`${conseillerActuel} / ${
                                        dossier?.nombreConseillerDeclare ||
                                        0
                                    }`}
                                    readOnly
                                    className="bg-white border-2 border-slate-200 text-center text-sm font-black text-[#E27D24] rounded-lg px-3 py-1 w-28 outline-none select-none"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">

                                    <Input
                                        label="Nom"
                                        name="nom_conseiller"
                                        value={
                                            formData.nom_conseiller
                                        }
                                        placeholder="Saisir le nom"
                                        onChange={
                                            handleInputChange
                                        }
                                        required
                                    />

                                    <Input
                                        label="Prénoms"
                                        name="pre_conseiller"
                                        value={
                                            formData.pre_conseiller
                                        }
                                        placeholder="Saisir les prénoms"
                                        onChange={
                                            handleInputChange
                                        }
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-3 gap-4">

                                    <div className="col-span-1">

                                        <label className="block text-[10px] font-bold uppercase text-gray-500 mb-2">
                                            Sexe
                                        </label>

                                        <select
                                            name="sexe"
                                            value={
                                                formData.sexe
                                            }
                                            onChange={
                                                handleInputChange
                                            }
                                            className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl px-3 py-3 text-sm font-bold focus:border-[#E27D24] outline-none"
                                        >
                                            <option value="M">
                                                M
                                            </option>

                                            <option value="F">
                                                F
                                            </option>
                                        </select>
                                    </div>

                                    <div className="col-span-2">

                                        <Input
                                            label="Date de naissance"
                                            name="date_naissance"
                                            value={
                                                formData.date_naissance
                                            }
                                            type="date"
                                            onChange={
                                                handleInputChange
                                            }
                                            required
                                        />
                                    </div>
                                </div>

                                <Input
                                    label="Lieu de naissance"
                                    name="lieu_naissance"
                                    value={
                                        formData.lieu_naissance
                                    }
                                    placeholder="Ville/Commune"
                                    onChange={
                                        handleInputChange
                                    }
                                    required
                                />

                                <Input
                                    label="Profession"
                                    name="profession"
                                    value={
                                        formData.profession
                                    }
                                    placeholder="Ex: Enseignant"
                                    onChange={
                                        handleInputChange
                                    }
                                    required
                                />

                                {/* CONTACTS */}

                                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">

                                    <Input
                                        label="Contact Orange"
                                        name="telOrange"
                                        value={
                                            formData.telOrange
                                        }
                                        placeholder="0707070707"
                                        onChange={
                                            handleInputChange
                                        }
                                    />

                                    <Input
                                        label="Contact MTN"
                                        name="telMtn"
                                        value={
                                            formData.telMtn
                                        }
                                        placeholder="0505050505"
                                        onChange={
                                            handleInputChange
                                        }
                                    />

                                    <Input
                                        label="Contact Moov"
                                        name="telMoov"
                                        value={
                                            formData.telMoov
                                        }
                                        placeholder="0101010101"
                                        onChange={
                                            handleInputChange
                                        }
                                    />
                                </div>

                                {/* ADRESSES */}

                                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">

                                    <Input
                                        label="Domicile / Résidence Actuelle"
                                        name="domicile"
                                        value={
                                            formData.domicile
                                        }
                                        placeholder="Quartier, Rue, Porte"
                                        onChange={
                                            handleInputChange
                                        }
                                        required
                                    />

                                    <Input
                                        label="Adresse Postale"
                                        name="adress_postale"
                                        value={
                                            formData.adress_postale
                                        }
                                        placeholder="Ex: BP 123 Abidjan"
                                        onChange={
                                            handleInputChange
                                        }
                                    />
                                </div>

                                {/* RÉSIDENCE */}

                                <div className="md:col-span-2 bg-slate-50 p-4 rounded-2xl border border-slate-100">

                                    <label className="block text-[10px] font-black uppercase text-gray-500 mb-2">
                                        Le candidat réside-t-il dans la circonscription ?
                                    </label>

                                    <div className="flex items-center space-x-6">

                                        <label className="flex items-center space-x-2 cursor-pointer text-sm font-bold text-gray-700">

                                            <input
                                                type="radio"
                                                name="resid"
                                                value="Oui"
                                                checked={
                                                    formData.resid ===
                                                    'Oui'
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                className="h-4 w-4 accent-[#E27D24]"
                                            />

                                            <span>
                                                Oui
                                            </span>
                                        </label>

                                        <label className="flex items-center space-x-2 cursor-pointer text-sm font-bold text-gray-700">

                                            <input
                                                type="radio"
                                                name="resid"
                                                value="Non"
                                                checked={
                                                    formData.resid ===
                                                    'Non'
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                className="h-4 w-4 accent-[#E27D24]"
                                            />

                                            <span>
                                                Non
                                            </span>
                                        </label>
                                    </div>
                                </div>

                                {/* IDENTIFICATION */}

                                <Input
                                    label="N° CNI ou MNI"
                                    name="num_cni"
                                    value={
                                        formData.num_cni
                                    }
                                    placeholder="C 0000 0000 00"
                                    onChange={
                                        handleInputChange
                                    }
                                    required
                                />

                                <Input
                                    label="N° Carte Électeur"
                                    name="num_electeur"
                                    value={
                                        formData.num_electeur
                                    }
                                    placeholder="Ex: CE-00000000"
                                    onChange={
                                        handleInputChange
                                    }
                                    required
                                />

                                {/* NATURALISATION */}

                                <div className="flex items-center space-x-6 h-full pt-4 md:col-span-2">

                                    <Checkbox
                                        label="Naturalisé(e)"
                                        name="naturalise"
                                        checked={
                                            formData.naturalise
                                        }
                                        onChange={
                                            handleInputChange
                                        }
                                    />
                                </div>

                                {formData.naturalise && (
                                    <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4 bg-orange-50/50 p-4 rounded-2xl border border-orange-100">

                                        <Input
                                            label="N° Décret Naturalisation"
                                            name="NumDecretNatur"
                                            value={
                                                formData.NumDecretNatur
                                            }
                                            placeholder="N° Décret"
                                            onChange={
                                                handleInputChange
                                            }
                                            required
                                        />

                                        <Input
                                            label="Date Décret Naturalisation"
                                            name="DatDecretNatur"
                                            value={
                                                formData.DatDecretNatur
                                            }
                                            type="date"
                                            onChange={
                                                handleInputChange
                                            }
                                            required
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* =============================================
                            FILIATION
                        ============================================== */}

                        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm">

                            <h3 className="text-lg font-black text-gray-900 mb-6 flex items-center">

                                <span className="bg-blue-100 text-blue-600 h-8 w-8 rounded-lg flex items-center justify-center mr-3 text-sm">
                                    02
                                </span>

                                Filiation (Informations Parentales)
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                                {/* PÈRE */}

                                <div className="space-y-4 border-r border-gray-100 pr-4">

                                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">
                                        Informations du Père
                                    </p>

                                    <Input
                                        label="Nom du Père"
                                        name="nomPere"
                                        value={
                                            formData.nomPere
                                        }
                                        onChange={
                                            handleInputChange
                                        }
                                        required
                                    />

                                    <Input
                                        label="Prénoms du Père"
                                        name="prePere"
                                        value={
                                            formData.prePere
                                        }
                                        onChange={
                                            handleInputChange
                                        }
                                        required
                                    />

                                    <Input
                                        label="Date de Naissance du Père"
                                        name="datNaissPere"
                                        value={
                                            formData.datNaissPere
                                        }
                                        type="date"
                                        onChange={
                                            handleInputChange
                                        }
                                    />

                                    <Input
                                        label="Lieu de Naissance du Père"
                                        name="lieuNaissPere"
                                        value={
                                            formData.lieuNaissPere
                                        }
                                        onChange={
                                            handleInputChange
                                        }
                                        required
                                    />

                                    <Input
                                        label="Nationalité du Père"
                                        name="nationPere"
                                        value={
                                            formData.nationPere
                                        }
                                        placeholder="Ex: Ivoirienne"
                                        onChange={
                                            handleInputChange
                                        }
                                        required
                                    />
                                </div>

                                {/* MÈRE */}

                                <div className="space-y-4">

                                    <p className="text-[10px] font-black text-pink-600 uppercase tracking-widest">
                                        Informations de la Mère
                                    </p>

                                    <Input
                                        label="Nom de la Mère"
                                        name="nomMere"
                                        value={
                                            formData.nomMere
                                        }
                                        onChange={
                                            handleInputChange
                                        }
                                        required
                                    />

                                    <Input
                                        label="Prénoms de la Mère"
                                        name="preMere"
                                        value={
                                            formData.preMere
                                        }
                                        onChange={
                                            handleInputChange
                                        }
                                        required
                                    />

                                    <Input
                                        label="Date de Naissance de la Mère"
                                        name="datNaissMere"
                                        value={
                                            formData.datNaissMere
                                        }
                                        type="date"
                                        onChange={
                                            handleInputChange
                                        }
                                    />

                                    <Input
                                        label="Lieu de Naissance de la Mère"
                                        name="lieuNaissMere"
                                        value={
                                            formData.lieuNaissMere
                                        }
                                        onChange={
                                            handleInputChange
                                        }
                                        required
                                    />

                                    <Input
                                        label="Nationalité de la Mère"
                                        name="nationMere"
                                        value={
                                            formData.nationMere
                                        }
                                        placeholder="Ex: Ivoirienne"
                                        onChange={
                                            handleInputChange
                                        }
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* =================================================
                        COLONNE DROITE : PIÈCES
                    ================================================== */}

                    <div className="xl:col-span-5 space-y-6">

                        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm sticky top-24">

                            <h3 className="text-lg font-black text-gray-900 mb-6 flex items-center">

                                <span className="bg-emerald-100 text-emerald-700 h-8 w-8 rounded-lg flex items-center justify-center mr-3 text-sm">
                                    03
                                </span>

                                Pièces Justificatives
                            </h3>

                            <div className="space-y-4">

                                <DocRow
                                    label="Extrait de Naissance"
                                    name="EXTRAIT_NAISSANCE"
                                    data={
                                        formData.docs
                                            .EXTRAIT_NAISSANCE
                                    }
                                    onChange={
                                        handleDocChange
                                    }
                                />

                                <DocRow
                                    label="Certificat de Nationalité"
                                    name="CERTIFICAT_NATIONALITE"
                                    data={
                                        formData.docs
                                            .CERTIFICAT_NATIONALITE
                                    }
                                    onChange={
                                        handleDocChange
                                    }
                                />

                                <DocRow
                                    label="Casier Judiciaire"
                                    name="CASIER_JUDICIAIRE"
                                    data={
                                        formData.docs
                                            .CASIER_JUDICIAIRE
                                    }
                                    onChange={
                                        handleDocChange
                                    }
                                />

                                <DocRow
                                    label="Attestation Fiscale"
                                    name="ATTESTATION_FISCALE"
                                    data={
                                        formData.docs
                                            .ATTESTATION_FISCALE
                                    }
                                    onChange={
                                        handleDocChange
                                    }
                                />

                                <DocRow
                                    label="Attestation Résidence"
                                    name="ATTESTATION_RESIDENCE"
                                    data={
                                        formData.docs
                                            .ATTESTATION_RESIDENCE
                                    }
                                    onChange={
                                        handleDocChange
                                    }
                                />

                                <DocRow
                                    label="Déclaration de Candidature"
                                    name="DECLARATION_CANDIDATURE"
                                    data={
                                        formData.docs
                                            .DECLARATION_CANDIDATURE
                                    }
                                    onChange={
                                        handleDocChange
                                    }
                                />

                                <DocRow
                                    label="Lettre d'Investiture"
                                    name="LETTRE_INVESTITURE"
                                    data={
                                        formData.docs
                                            .LETTRE_INVESTITURE
                                    }
                                    onChange={
                                        handleDocChange
                                    }
                                />

                                <DocRow
                                    label="Reçu de Cautionnement"
                                    name="RECU_CAUTIONNEMENT"
                                    data={
                                        formData.docs
                                            .RECU_CAUTIONNEMENT
                                    }
                                    onChange={
                                        handleDocChange
                                    }
                                />
                            </div>

                            {/* =================================================
                                BOUTONS
                            ================================================== */}

                            <div className="mt-10 grid grid-cols-2 gap-4">

                                <button
                                    type="button"
                                    onClick={
                                        handleAnnulerSaisie
                                    }
                                    className="py-4 text-gray-500 font-bold hover:text-red-600 transition-colors"
                                >
                                    Annuler
                                </button>

                                <button
                                    type="submit"
                                    disabled={
                                        submitting
                                    }
                                    className={`py-4 text-white font-black rounded-2xl shadow-xl transition-all active:scale-95 text-center px-2 uppercase text-xs md:text-sm tracking-wider ${
                                        conseillerActuel ===
                                        dossier?.nombreConseillerDeclare
                                            ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-900/20'
                                            : 'bg-[#E27D24] hover:bg-[#c96919] shadow-orange-900/20'
                                    } ${
                                        submitting
                                            ? 'opacity-50 cursor-not-allowed'
                                            : ''
                                    }`}
                                >
                                    {modeModification
                                        ? 'Enregistrer la correction'
                                        : conseillerActuel ===
                                          dossier?.nombreConseillerDeclare
                                        ? 'Terminer la saisie'
                                        : 'Suivant'}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </main>

            {/* =====================================================
                ANIMATIONS
            ====================================================== */}

            <style jsx global>{`
                @keyframes loadingBar {
                    0% {
                        width: 0%;
                    }

                    100% {
                        width: 100%;
                    }
                }

                .animate-loading-bar {
                    animation: loadingBar 1.8s linear forwards;
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }

                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .animate-scale-up {
                    animation: fadeInUp
                        0.2s
                        cubic-bezier(
                            0.16,
                            1,
                            0.3,
                            1
                        )
                        forwards;
                }
            `}</style>
        </div>
    );
}

// ============================================================
// SOUS-COMPOSANT INPUT
// ============================================================

const Input = ({
    label,
    name,
    type = 'text',
    placeholder = '',
    value,
    onChange,
    required = false,
}: {
    label: string;
    name: string;
    type?: string;
    placeholder?: string;
    value?: string;
    onChange: (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement
        >
    ) => void;
    required?: boolean;
}) => (
    <div>
        <label className="block text-[10px] font-black uppercase text-gray-500 mb-1.5 ml-1">
            {label}{' '}
            {required && (
                <span className="text-red-500">
                    *
                </span>
            )}
        </label>

        <input
            type={type}
            name={name}
            value={value || ''}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-xl text-sm font-bold text-gray-800 placeholder-gray-300 transition-all focus:outline-none focus:border-[#E27D24] focus:bg-white"
        />
    </div>
);

// ============================================================
// SOUS-COMPOSANT CHECKBOX
// ============================================================

const Checkbox = ({
    label,
    name,
    checked,
    onChange,
}: {
    label: string;
    name: string;
    checked: boolean;
    onChange: (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement
        >
    ) => void;
}) => (
    <label className="flex items-center space-x-3 cursor-pointer group">

        <input
            type="checkbox"
            name={name}
            checked={!!checked}
            onChange={onChange}
            className="h-5 w-5 rounded border-gray-300 text-[#E27D24] focus:ring-[#E27D24] accent-[#E27D24]"
        />

        <span className="text-sm font-bold text-gray-700 group-hover:text-gray-900">
            {label}
        </span>
    </label>
);

// ============================================================
// SOUS-COMPOSANT DOC ROW
// ============================================================

const DocRow = ({
    label,
    name,
    data,
    onChange,
}: {
    label: string;
    name: string;
    data: DocDetails;
    onChange: (
        docName: string,
        field: string,
        value: any
    ) => void;
}) => (
    <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl space-y-2">

        <div className="flex items-center justify-between">

            <span className="text-xs font-bold text-slate-700">
                {label}
            </span>

            <input
                type="checkbox"
                checked={
                    data?.fourni || false
                }
                onChange={(e) =>
                    onChange(
                        name,
                        'fourni',
                        e.target.checked
                    )
                }
                className="h-4 w-4 rounded accent-emerald-600"
            />
        </div>

        {data?.fourni && (
            <div className="grid grid-cols-2 gap-2 pt-1">

                <input
                    type="date"
                    value={
                        data?.date || ''
                    }
                    onChange={(e) =>
                        onChange(
                            name,
                            'date',
                            e.target.value
                        )
                    }
                    className="px-2 py-1 text-xs bg-white border border-slate-200 rounded-lg outline-none focus:border-[#E27D24]"
                />

                <input
                    type="text"
                    placeholder="Lieu de délivrance"
                    value={
                        data?.lieu || ''
                    }
                    onChange={(e) =>
                        onChange(
                            name,
                            'lieu',
                            e.target.value
                        )
                    }
                    className="px-2 py-1 text-xs bg-white border border-slate-200 rounded-lg outline-none focus:border-[#E27D24]"
                />
            </div>
        )}
    </div>
);