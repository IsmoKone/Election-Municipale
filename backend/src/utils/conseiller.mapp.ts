// Helper pour nettoyer la saisie côté client (ne conserve que les chiffres)
export const formatOnlyDigits = (value: string, maxLength?: number): string => {
  const cleaned = value.replace(/\D/g, '');
  return maxLength ? cleaned.slice(0, maxLength) : cleaned;
};

export function mapFormDataToApiPayload(
  formData: any,
  conseillerActuel: number,
  idDossier: number,
  idUtilisateur: number
) {
  const docMappingKeys: Record<string, string> = {
    extraitNaissance: 'EXTRAIT_NAISSANCE',
    certificatNationalite: 'CERTIFICAT_NATIONALITE',
    casierJudiciaire: 'CASIER_JUDICIAIRE',
    attestFiscale: 'ATTESTATION_FISCALE',
    attestationResidence: 'ATTESTATION_RESIDENCE',
    declarationCandidature: 'DECLARATION_CANDIDATURE',
    lettreInvestiture: 'LETTRE_INVESTITURE',
  };

  const documents = Object.entries(formData.docs || {}).map(([key, value]: [string, any]) => ({
    type: docMappingKeys[key],
    fourni: Boolean(value.fourni),
    dateEmission: value.date || undefined,
    lieuEmission: value.lieu || undefined,
  }));

  return {
    numOrdre: conseillerActuel,
    nom: formData.nomCandidat,
    prenoms: formData.prenomsCandidat,
    sexe: formData.sexe,
    dateNaissance: formData.dateNaissance,
    lieuNaissance: formData.lieuNaissance,
    profession: formData.profession,
    domicile: formData.domicile,
    adressePostale: formData.adressePostale || undefined,
    numCNI: formData.numCNI ? formatOnlyDigits(formData.numCNI) : undefined,
    numCarteElecteur: formatOnlyDigits(formData.numCarteElecteur),
    resideCirconscription: formData.resideCirconscription === 'Oui',

    // Naturalisation
    naturalise: Boolean(formData.naturalise),
    numDecretNaturalisation: formData.naturalise ? formData.numDecretNaturalisation : undefined,
    dateDecretNaturalisation: formData.naturalise ? formData.dateDecretNaturalisation : undefined,

    // Téléphones (Garantis nettoyés et max 10 chiffres)
    telephones: {
      orange: formData.contactOrange ? formatOnlyDigits(formData.contactOrange, 10) : undefined,
      mtn: formData.contactMtn ? formatOnlyDigits(formData.contactMtn, 10) : undefined,
      moov: formData.contactMoov ? formatOnlyDigits(formData.contactMoov, 10) : undefined,
    },

    // Filiation
    parentsPere: {
      nom: formData.nomPere,
      prenoms: formData.prenomPere,
      dateNaissance: formData.dateNaissancePere || undefined,
      lieuNaissance: formData.lieuNaissancePere || undefined,
      nationalite: formData.nationalitePere || undefined,
    },
    parentsMere: {
      nom: formData.nomMere,
      prenoms: formData.prenomMere,
      dateNaissance: formData.dateNaissanceMere || undefined,
      lieuNaissance: formData.lieuNaissanceMere || undefined,
      nationalite: formData.nationaliteMere || undefined,
    },

    documents,
    id_dossier: idDossier,
    idUtil: idUtilisateur,
  };
}