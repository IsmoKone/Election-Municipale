-- CreateTable
CREATE TABLE "Region" (
    "id_region" SERIAL NOT NULL,
    "nom_region" TEXT NOT NULL,
    "lib_reg" TEXT NOT NULL,

    CONSTRAINT "Region_pkey" PRIMARY KEY ("id_region")
);

-- CreateTable
CREATE TABLE "Circonscription" (
    "id_circon" SERIAL NOT NULL,
    "nom_circon" TEXT NOT NULL,
    "lib_circon" TEXT NOT NULL,
    "id_region" INTEGER NOT NULL,

    CONSTRAINT "Circonscription_pkey" PRIMARY KEY ("id_circon")
);

-- CreateTable
CREATE TABLE "Dossier" (
    "id_dossier" SERIAL NOT NULL,
    "num_dossier" TEXT NOT NULL,
    "dateDepot" TIMESTAMP(3) NOT NULL,
    "heureDepot" TEXT NOT NULL,
    "statut" TEXT NOT NULL,
    "idUtil" INTEGER NOT NULL,
    "couleur1" TEXT,
    "couleur2" TEXT,
    "couleur3" TEXT,
    "intituleDoss" TEXT NOT NULL,
    "sigle" TEXT NOT NULL,
    "urlSymbol" TEXT,
    "id_circon" INTEGER NOT NULL,
    "id_box" INTEGER NOT NULL,
    "id_commission" INTEGER NOT NULL,
    "id_region" INTEGER NOT NULL,

    CONSTRAINT "Dossier_pkey" PRIMARY KEY ("id_dossier")
);

-- CreateTable
CREATE TABLE "Box" (
    "id_box" SERIAL NOT NULL,
    "nom_perso_box" TEXT NOT NULL,
    "pre_perso_box" TEXT NOT NULL,
    "lib_box" TEXT NOT NULL,
    "contact" TEXT NOT NULL,
    "idUtil" INTEGER NOT NULL,

    CONSTRAINT "Box_pkey" PRIMARY KEY ("id_box")
);

-- CreateTable
CREATE TABLE "Commission" (
    "id_commission" SERIAL NOT NULL,
    "libelle" TEXT NOT NULL,
    "decision" TEXT NOT NULL,
    "nom" TEXT NOT NULL,

    CONSTRAINT "Commission_pkey" PRIMARY KEY ("id_commission")
);

-- CreateTable
CREATE TABLE "MembreCommission" (
    "id_membr_commission" SERIAL NOT NULL,
    "code" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "prenom" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "id_commission" INTEGER NOT NULL,

    CONSTRAINT "MembreCommission_pkey" PRIMARY KEY ("id_membr_commission")
);

-- CreateTable
CREATE TABLE "BordereauTransmission" (
    "idBordTrans" SERIAL NOT NULL,
    "NumBordTrans" TEXT NOT NULL,
    "DateTransBordTrans" TIMESTAMP(3) NOT NULL,
    "idUtil" INTEGER NOT NULL,
    "id_dossier" INTEGER NOT NULL,

    CONSTRAINT "BordereauTransmission_pkey" PRIMARY KEY ("idBordTrans")
);

-- CreateTable
CREATE TABLE "Conseiller" (
    "id_conseiller" SERIAL NOT NULL,
    "nom_conseiller" TEXT NOT NULL,
    "pre_conseiller" TEXT NOT NULL,
    "num_ordre" TEXT NOT NULL,
    "telOrang" TEXT,
    "telMtn" TEXT,
    "telMoov" TEXT,
    "DatDecretNatur" TIMESTAMP(3),
    "NumDecretNatur" TEXT,
    "nomPere" TEXT NOT NULL,
    "nomMere" TEXT NOT NULL,
    "prePere" TEXT NOT NULL,
    "preMere" TEXT NOT NULL,
    "nationPere" TEXT NOT NULL,
    "nationMere" TEXT NOT NULL,
    "datNaissMere" TIMESTAMP(3),
    "datNaissPere" TIMESTAMP(3),
    "lieuNaissPere" TEXT,
    "lieuNaissMere" TEXT,
    "resid" TEXT NOT NULL,
    "adress_postale" TEXT,
    "profession" TEXT NOT NULL,
    "sexe" TEXT NOT NULL,
    "domicile" TEXT NOT NULL,
    "num_electeur" TEXT NOT NULL,
    "lieu_naissance" TEXT NOT NULL,
    "date_naissance" TIMESTAMP(3) NOT NULL,
    "statut" TEXT NOT NULL,
    "idUtil" INTEGER NOT NULL,
    "nationalite" TEXT NOT NULL,
    "id_dossier" INTEGER NOT NULL,
    "id_parti" INTEGER,

    CONSTRAINT "Conseiller_pkey" PRIMARY KEY ("id_conseiller")
);

-- CreateTable
CREATE TABLE "PartiPolitique" (
    "id_parti" SERIAL NOT NULL,
    "libParti" TEXT NOT NULL,

    CONSTRAINT "PartiPolitique_pkey" PRIMARY KEY ("id_parti")
);

-- CreateTable
CREATE TABLE "Piece" (
    "id_piece" SERIAL NOT NULL,
    "type_piece" TEXT,
    "url_photo" TEXT,
    "statut" TEXT NOT NULL DEFAULT 'EN_ATTENTE',
    "motif_rejet" TEXT,
    "date_verification" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "id_conseiller" INTEGER NOT NULL,
    "id_membr_commission" INTEGER,

    CONSTRAINT "Piece_pkey" PRIMARY KEY ("id_piece")
);

-- CreateTable
CREATE TABLE "ListeElectoraleProvisoire" (
    "NumFormLEP" TEXT NOT NULL,
    "CodeDepartLEP" TEXT NOT NULL,
    "LibDepartLEP" TEXT NOT NULL,
    "CodeSousPrefLEP" TEXT NOT NULL,
    "LibSousPrefLEP" TEXT NOT NULL,
    "CodeComLEP" TEXT NOT NULL,
    "LibComLEP" TEXT NOT NULL,
    "CodeLieuVoteLEP" TEXT NOT NULL,
    "LibLieuVoteLEP" TEXT NOT NULL,
    "BureauVoteLEP" TEXT NOT NULL,
    "NomJeunFilleLEP" TEXT,
    "NomEpousLEP" TEXT,
    "PrenLEP" TEXT NOT NULL,
    "SexeLEP" TEXT NOT NULL,
    "DateNaisLEP" TIMESTAMP(3) NOT NULL,
    "LieuNaisLEP" TEXT NOT NULL,
    "NomPereLEP" TEXT NOT NULL,
    "NomMereLEP" TEXT NOT NULL,
    "PrenPereLEP" TEXT NOT NULL,
    "PrenMereLEP" TEXT NOT NULL,
    "NumElectLEP" TEXT NOT NULL,
    "DateNaisMereLEP" TIMESTAMP(3),
    "DateNaisPereLEP" TIMESTAMP(3),
    "LieuNaisMerLEP" TEXT,
    "LieuNaisPerLEP" TEXT,
    "AdPhysLEP" TEXT,
    "AdPostLEP" TEXT,
    "ProfesLEP" TEXT,
    "AnneeInscrLEP" INTEGER NOT NULL,
    "id_conseiller" INTEGER NOT NULL,

    CONSTRAINT "ListeElectoraleProvisoire_pkey" PRIMARY KEY ("NumFormLEP")
);

-- CreateTable
CREATE TABLE "Role" (
    "IdRole" SERIAL NOT NULL,
    "libRole" TEXT NOT NULL,

    CONSTRAINT "Role_pkey" PRIMARY KEY ("IdRole")
);

-- CreateTable
CREATE TABLE "Utilisateur" (
    "idUtil" SERIAL NOT NULL,
    "nom_util" TEXT NOT NULL,
    "pre_util" TEXT NOT NULL,
    "tel_util" TEXT NOT NULL,
    "role_desc" TEXT,
    "sexe" TEXT NOT NULL,
    "motDePasse" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "actif" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "IdRole" INTEGER NOT NULL,

    CONSTRAINT "Utilisateur_pkey" PRIMARY KEY ("idUtil")
);

-- CreateTable
CREATE TABLE "HistoriAction" (
    "id_historique" SERIAL NOT NULL,
    "adress_ip" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "support" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "date_action" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "idUtil" INTEGER NOT NULL,

    CONSTRAINT "HistoriAction_pkey" PRIMARY KEY ("id_historique")
);

-- CreateIndex
CREATE UNIQUE INDEX "Dossier_num_dossier_key" ON "Dossier"("num_dossier");

-- CreateIndex
CREATE UNIQUE INDEX "MembreCommission_code_key" ON "MembreCommission"("code");

-- CreateIndex
CREATE UNIQUE INDEX "BordereauTransmission_NumBordTrans_key" ON "BordereauTransmission"("NumBordTrans");

-- CreateIndex
CREATE UNIQUE INDEX "Conseiller_num_electeur_key" ON "Conseiller"("num_electeur");

-- CreateIndex
CREATE UNIQUE INDEX "ListeElectoraleProvisoire_NumElectLEP_key" ON "ListeElectoraleProvisoire"("NumElectLEP");

-- CreateIndex
CREATE UNIQUE INDEX "Role_libRole_key" ON "Role"("libRole");

-- CreateIndex
CREATE UNIQUE INDEX "Utilisateur_email_key" ON "Utilisateur"("email");

-- AddForeignKey
ALTER TABLE "Circonscription" ADD CONSTRAINT "Circonscription_id_region_fkey" FOREIGN KEY ("id_region") REFERENCES "Region"("id_region") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dossier" ADD CONSTRAINT "Dossier_id_circon_fkey" FOREIGN KEY ("id_circon") REFERENCES "Circonscription"("id_circon") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dossier" ADD CONSTRAINT "Dossier_id_region_fkey" FOREIGN KEY ("id_region") REFERENCES "Region"("id_region") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dossier" ADD CONSTRAINT "Dossier_id_box_fkey" FOREIGN KEY ("id_box") REFERENCES "Box"("id_box") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dossier" ADD CONSTRAINT "Dossier_id_commission_fkey" FOREIGN KEY ("id_commission") REFERENCES "Commission"("id_commission") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dossier" ADD CONSTRAINT "Dossier_idUtil_fkey" FOREIGN KEY ("idUtil") REFERENCES "Utilisateur"("idUtil") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MembreCommission" ADD CONSTRAINT "MembreCommission_id_commission_fkey" FOREIGN KEY ("id_commission") REFERENCES "Commission"("id_commission") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BordereauTransmission" ADD CONSTRAINT "BordereauTransmission_id_dossier_fkey" FOREIGN KEY ("id_dossier") REFERENCES "Dossier"("id_dossier") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BordereauTransmission" ADD CONSTRAINT "BordereauTransmission_idUtil_fkey" FOREIGN KEY ("idUtil") REFERENCES "Utilisateur"("idUtil") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Conseiller" ADD CONSTRAINT "Conseiller_id_dossier_fkey" FOREIGN KEY ("id_dossier") REFERENCES "Dossier"("id_dossier") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Conseiller" ADD CONSTRAINT "Conseiller_id_parti_fkey" FOREIGN KEY ("id_parti") REFERENCES "PartiPolitique"("id_parti") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Conseiller" ADD CONSTRAINT "Conseiller_idUtil_fkey" FOREIGN KEY ("idUtil") REFERENCES "Utilisateur"("idUtil") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Piece" ADD CONSTRAINT "Piece_id_conseiller_fkey" FOREIGN KEY ("id_conseiller") REFERENCES "Conseiller"("id_conseiller") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Piece" ADD CONSTRAINT "Piece_id_membr_commission_fkey" FOREIGN KEY ("id_membr_commission") REFERENCES "MembreCommission"("id_membr_commission") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ListeElectoraleProvisoire" ADD CONSTRAINT "ListeElectoraleProvisoire_id_conseiller_fkey" FOREIGN KEY ("id_conseiller") REFERENCES "Conseiller"("id_conseiller") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Utilisateur" ADD CONSTRAINT "Utilisateur_IdRole_fkey" FOREIGN KEY ("IdRole") REFERENCES "Role"("IdRole") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoriAction" ADD CONSTRAINT "HistoriAction_idUtil_fkey" FOREIGN KEY ("idUtil") REFERENCES "Utilisateur"("idUtil") ON DELETE CASCADE ON UPDATE CASCADE;
